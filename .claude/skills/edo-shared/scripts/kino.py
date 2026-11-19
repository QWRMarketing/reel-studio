"""Call Kino's local MCP server over HTTP when the session's `kino` MCP connection is down.

Kino (kino.ai desktop) serves MCP at http://127.0.0.1:45680/mcp while the app is open. Claude Code only connects at
session start, so if Kino was closed then, the kino tools are missing for the whole session. This script talks to
the same endpoint directly. Prefer the real MCP tools when they are loaded.

Usage (run with any Python 3.9+, no packages needed):
  python -I kino.py ping                              # is Kino up?
  python -I kino.py list [filter]                     # tool names + first line of each description
  python -I kino.py schema <tool>                     # full input schema of one tool
  python -I kino.py call <tool> '<json args>'         # call a tool, print the result text
  python -I kino.py call <tool> @args.json            # args from a file (avoids shell quoting on Windows)

Exit codes: 0 ok, 2 Kino not reachable (ask the user to open Kino), 3 tool error.
"""
import json
import os
import time
import sys
import urllib.error
import urllib.request

URL = "http://127.0.0.1:45680/mcp"
HEADERS = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream"}


def rpc(method, params=None, rid=1, timeout=600):
    body = {"jsonrpc": "2.0", "id": rid, "method": method}
    if params is not None:
        body["params"] = params
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers=HEADERS, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            raw = r.read().decode("utf-8", "replace")
    except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
        print(f"Kino is not reachable at {URL}: {e}. Ask the user to open the Kino app.", file=sys.stderr)
        sys.exit(2)
    # Streamable HTTP answers as SSE ("event: message\ndata: {...}") or plain JSON.
    payloads = [ln[5:].strip() for ln in raw.splitlines() if ln.startswith("data:")] or [raw]
    for p in payloads:
        try:
            msg = json.loads(p)
        except json.JSONDecodeError:
            continue
        if msg.get("id") == rid:
            return msg
    return json.loads(payloads[-1])


def tools():
    return rpc("tools/list", rid=2)["result"]["tools"]


def main(argv):
    if len(argv) < 2 or argv[1] in ("-h", "--help"):
        print(__doc__)
        return 0
    cmd = argv[1]
    if cmd == "ping":
        info = rpc("initialize", {"protocolVersion": "2025-06-18", "capabilities": {},
                                  "clientInfo": {"name": "edo-kino-cli", "version": "1"}})
        print(json.dumps(info.get("result", {}).get("serverInfo", {}), indent=1))
        return 0
    if cmd == "list":
        flt = argv[2].lower() if len(argv) > 2 else ""
        for t in tools():
            line = (t.get("description") or "").strip().splitlines()[0][:140]
            if flt in t["name"].lower() or flt in line.lower():
                print(f"{t['name']}: {line}")
        return 0
    if cmd == "schema":
        for t in tools():
            if t["name"] == argv[2]:
                print(t.get("description", ""))
                print(json.dumps(t.get("inputSchema", {}), indent=1))
                return 0
        print("no such tool", file=sys.stderr)
        return 3
    if cmd == "call":
        name = argv[2]
        arg = argv[3] if len(argv) > 3 else "{}"
        if arg.startswith("@"):
            with open(arg[1:], encoding="utf-8") as f:
                arg = f.read()
        res = rpc("tools/call", {"name": name, "arguments": json.loads(arg)}, rid=3)
        if "error" in res:
            print(json.dumps(res["error"], indent=1), file=sys.stderr)
            return 3
        result = res.get("result", {})
        for i, c in enumerate(result.get("content", [])):
            if c.get("type") == "text":
                print(c["text"])
            elif c.get("type") == "image" and c.get("data"):
                # save images (projectScreenshot, lookAtFrames) so Claude can open them with Read
                import base64
                import tempfile
                ext = {"image/png": ".png", "image/webp": ".webp"}.get(c.get("mimeType"), ".jpg")
                out = os.path.join(tempfile.gettempdir(), f"kino_{name}_{int(time.time())}_{i}{ext}")
                with open(out, "wb") as f:
                    f.write(base64.b64decode(c["data"]))
                print(f"[image saved: {out}]")
            else:
                print(json.dumps({k: v for k, v in c.items() if k != "data"}))
        if result.get("structuredContent") and not result.get("content"):
            print(json.dumps(result["structuredContent"], indent=1))
        return 3 if result.get("isError") else 0
    print(__doc__)
    return 1


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(main(sys.argv))
