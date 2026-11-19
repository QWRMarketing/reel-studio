# Welcome to reel-studio

This repo is the team's shared reel machine. Open it in Claude Code and Claude knows:
- the house styles (@founded, Edo, Metromedia, motionmaxxing);
- the house rules;
- every tool.

Setup takes about 30 minutes once, mostly downloads.

## 1. Accounts you need (your own, never shared)
| Account | Why | Cost |
|---|---|---|
| Claude (Pro or Max), with Claude Code | The assistant | Your plan |
| GitHub | To get the repo and send your changes | Free |
| Kino desktop app, joined to the team workspace | The edit; shared media and projects | Editor seat $25 a month (on the free plan you can only watch and comment) |
| Artlist | Voices, music and stock under your own licence | Your Artlist plan |
| TwelveLabs | Jockey video analysis (optional) | Free tier |

Ask the owner for:
- the GitHub repo invite;
- the Kino team workspace invite;
- access to the shared media drive.

## 2. Install the basics
In PowerShell, install anything you don't have yet, then close and reopen PowerShell:
```powershell
winget install OpenJS.NodeJS Python.Python.3.12 Gyan.FFmpeg yt-dlp.yt-dlp GitHub.cli Git.Git
```
Also install [Google Chrome](https://www.google.com/chrome/), [Kino](https://kino.ai) and [Claude Code](https://claude.com/claude-code).

## 3. Get the repo and run setup
```powershell
gh auth login --web
```
```powershell
gh repo clone QWRMarketing/reel-studio $HOME\reel-studio
```
```powershell
cd $HOME\reel-studio; powershell -ExecutionPolicy Bypass -File setup\setup.ps1
```
Setup does four things:
- checks your tools;
- installs the render engine;
- builds the Python environment in `.venv`;
- sets `CHROME_PATH`.

If it lists something missing, install it and run it again.

## 4. Connect the tools
1. **Open Kino** and sign in, and leave it running. Claude talks to it on your PC.
2. **Start Claude Code in the repo folder.** Run `cd $HOME\reel-studio; claude`, or open the folder in the Claude desktop app.
3. **Approve the project's servers.** Claude Code asks to use this project's MCP servers (kino, artlist, jockey, artlist-stock, fablecut, cursorcam). Approve them.
4. **Sign in to the accounts.**
   - Type `/mcp`.
   - For **artlist** and **jockey**, choose **Authenticate** and sign in with your own account.
   - Kino needs no sign-in here; it uses the open app.
5. **Check it.** Ask Claude "what Kino project is open?" and "how many Artlist credits do I have?".

Never paste an API key or password into the chat. If a tool needs a key, set it yourself as an environment variable (`setx NAME value`) and reopen the terminal.

## 5. Learn the style (read in this order, about an hour)
1. `CLAUDE.md`: the house rules and which skill does what.
2. `reels/_reviews/REVIEW_2026-11-19.md`: what went wrong in the first three films, and why.
3. `.claude/skills/founded/SKILL.md`, then `study/founded/STYLE.md`: the @founded look and the measurements.
4. `.claude/skills/edo-shared/house-guide.md`: the writing voice.
5. Watch the three films (on the shared drive) beside their folders in `reels/`.

## 6. Make your first reel
Ask Claude: "Start a new founded reel about <topic>". It will:
- create `reels/<slug>/`;
- research facts with sources;
- write the script for approval.

From there it voices, picks footage, builds in Kino, renders and checks the reel against the references, asking for approval at each gate.

## 7. Share what you make and learn
```powershell
git checkout -b reel/<slug>
```
```powershell
git add -A; git commit -m "<slug>: what changed"; git push -u origin reel/<slug>
```
```powershell
gh pr create --fill
```
- Only text and code go to GitHub; `.gitignore` keeps media out.
- Put footage, music and renders in the Kino team workspace or the shared drive, under the same reel folder name.
- When the owner gives feedback, add it to `CLAUDE.md` or the skill in the same pull request, so everyone's Claude learns it.
