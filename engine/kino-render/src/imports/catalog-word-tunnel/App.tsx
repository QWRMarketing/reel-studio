import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Sequence, useCurrentFrame, useDelayRender, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Arimo"; // GTA film: one type system (was Archivo Black)
import { z } from "zod";
const font = loadFont("normal", {
  weights: ["700"],
  subsets: ["latin"]
});
const FONT = font.fontFamily;
const zColor = z.string().describe("__remotion-color");
export const schema = z.object({
  text: z.string(),
  preset: z.enum(["paper", "night", "riso", "custom"]),
  format: z.enum(["fill", "16:9", "9:16", "1:1"]),
  customColors: z.object({
    ground: zColor,
    ink: zColor,
    panel: zColor
  }).describe("Used when the preset is Custom"),
  speed: z.number().min(0).max(3).step(0.2).describe("1 moves the walls one row every 0.28 seconds")
});
export const defaultProps = {
  text: "WORLD",
  preset: "custom",
  format: "fill",
  customColors: {
    ground: "#d8141c",
    ink: "#111111",
    panel: "#c4121a"
  },
  speed: 1.6
};
const PRESETS = {
  paper: {
    ground: "#f8f4d9",
    ink: "#262424",
    panel: "#f3e8d5"
  },
  night: {
    ground: "#151413",
    ink: "#f1ecd8",
    panel: "#1f1d1b"
  },
  riso: {
    ground: "#f2ece0",
    ink: "#2b44c7",
    panel: "#e9e1d2"
  }
};

// Seconds. 25 rows pass at speed 1, and every speed step passes a whole number
// of rows, so the clip loops without a jump.
const DURATION = 7;
const ROWS_PER_SECOND = 25 / 7;

// Measurements of the GIF, in its 800px frame. One entry per wall, as rotations
// of the floor: vy is the plane's vanishing line below the frame's center,
// rowStep sets the row radii, lateral the width of a row per unit of the
// texture's lateral coordinate s, phase the row index at frame 0, sOffset a
// small sideways shift of the type, and haze where the deep rows fade (start,
// full) as distance from the center along the wall. The shader's wall index
// follows this order.
const WALLS = [{
  rotation: 0,
  vy: -69.87,
  rowStep: 920.98,
  lateral: 1.6491,
  phase: 0.01,
  sOffset: 0,
  haze: [99.6, 207]
}, {
  rotation: 90,
  vy: 56.87,
  rowStep: 434.6,
  lateral: 2.2342,
  phase: -0.2983,
  sOffset: 0.0045,
  haze: [153, 257]
}, {
  rotation: 180,
  vy: -67.68,
  rowStep: 917.46,
  lateral: 1.6512,
  phase: 0.0209,
  sOffset: 0.0044,
  haze: [99.6, 207]
}, {
  rotation: 270,
  vy: 56.04,
  rowStep: 425.49,
  lateral: 2.2183,
  phase: -0.2777,
  sOffset: 0.0104,
  haze: [153, 257]
}];
// The panel's half-size as a share of the half-frame, and its word's cap height
// and baseline below center, in the 800px frame. Archivo Black's caps are
// 0.688 em.
const PANEL = 0.29;
const PANEL_CAP = 19.5;
const PANEL_BASELINE = 8.5;
const CAP = 0.688;
// Within a row (0 at its deep edge, 1 at its near edge) the caps run from
// 0.0487 to 0.9553; the word is 0.1036 s wide per em of type.
const ROW_BASELINE = 0.9553;
const ROW_CAP = 0.9066;
const S_PER_EM = 0.1036;
// The word texture holds one period of a row (the word and a space) and PAD
// rows above and below it, for descenders and accents that reach into the
// neighboring rows. A unit of s is about 3.2 row heights on screen.
const PAD = 0.3;
const TEXEL_ASPECT = 3.2;
const MAX_TEXTURE = 4096;

// Color knobs hold hex, or rgb()/rgba() once they are translucent.
const rgb = color => {
  if (!color.startsWith("#")) return color.match(/[\d.]+/g).slice(0, 3).map(Number);
  const hex = color.length < 6 ? color.slice(1).split("").map(c => c + c).join("") : color.slice(1);
  return [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
};
let measureContext = null;
const measureEm = text => {
  measureContext = measureContext || document.createElement("canvas").getContext("2d");
  measureContext.font = "700 100px " + FONT;
  return measureContext.measureText(text).width / 100;
};

// The word is drawn into the texture and measured once the font has loaded, so
// frames wait for it.
let fontLoaded = false;
const FONT_READY = font.waitUntilDone().catch(() => undefined).then(() => {
  fontLoaded = true;
});
const useFontReady = () => {
  const [ready, setReady] = useState(fontLoaded);
  const {
    delayRender,
    continueRender
  } = useDelayRender();
  useLayoutEffect(() => {
    if (ready) return;
    const handle = delayRender("Loading Archivo Black");
    let live = true;
    FONT_READY.then(() => {
      if (live) setReady(true);
    });
    return () => {
      live = false;
      continueRender(handle);
    };
  }, [ready]);
  return ready;
};
const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
void main() {
	gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Per wall: u_plane = (center across, vanishing line, rowStep, lateral) and
// u_row = (sOffset, phase, last row drawn, half depth), in the wall's own
// floor-down frame; u_fade = where the haze starts and ends, as shares of the
// half depth.
const WALL_SHADER = `#version 300 es
precision highp float;
uniform vec2 u_size;
uniform sampler2D u_tile;
uniform float u_period;
uniform vec4 u_plane[4];
uniform vec4 u_row[4];
uniform vec2 u_fade[4];
uniform vec3 u_ground;
uniform vec3 u_ink;
uniform vec3 u_haze;
out vec4 fragColor;

const float PAD = ${PAD.toFixed(2)};

// Each wall owns the triangle between its frame edge and the center.
int wallAt(vec2 d) {
	vec2 h = u_size * 0.5;
	if (abs(d.y) / h.y >= abs(d.x) / h.x) return d.y >= 0.0 ? 0 : 2;
	return d.x < 0.0 ? 1 : 3;
}

// A point given from the frame's center, in wall i's floor-down frame.
vec2 local(int i, vec2 d) {
	vec2 h = u_size * 0.5;
	if (i == 0) return vec2(h.x + d.x, h.y + d.y);
	if (i == 1) return vec2(h.y + d.y, h.x - d.x);
	if (i == 2) return vec2(h.x - d.x, h.y - d.y);
	return vec2(h.y - d.y, h.x + d.x);
}

// x: position along the row in word periods; y: q, where row n spans
// q in (n - 1, n], deep edge at n.
vec2 rowCoord(int i, vec2 d) {
	vec2 p = local(i, d);
	vec4 plane = u_plane[i];
	float r = max(p.y - plane.y, 0.001);
	float q = plane.z / r + u_row[i].y;
	float s = (p.x - plane.x) / (plane.w * r) - u_row[i].x;
	return vec2(s / u_period + 0.5, q);
}

// Ink of one row at depth w within it (0 deep edge, 1 near edge).
float inkAt(float x, float w, vec2 gx, vec2 gy) {
	if (w < -PAD || w > 1.0 + PAD) return 0.0;
	return textureGrad(u_tile, vec2(fract(x), (w + PAD) / (1.0 + 2.0 * PAD)), gx, gy).a;
}

vec3 shade(vec2 d) {
	int i = wallAt(d);
	vec2 c = rowCoord(i, d);
	// The texture footprint of a quarter-pixel sample.
	vec2 tx = rowCoord(i, d + vec2(0.5, 0.0)) - c;
	vec2 ty = rowCoord(i, d + vec2(0.0, 0.5)) - c;
	float rows = 1.0 / (1.0 + 2.0 * PAD);
	vec2 gx = vec2(tx.x, tx.y * rows);
	vec2 gy = vec2(ty.x, ty.y * rows);
	float n = ceil(c.y);
	float w = n - c.y;
	float last = u_row[i].z;
	float ink = 0.0;
	if (n <= last) ink = inkAt(c.x, w, gx, gy);
	// The deeper row's descenders and the nearer row's accents.
	if (n + 1.0 <= last) ink = max(ink, inkAt(c.x, w + 1.0, gx, gy));
	if (n - 1.0 <= last) ink = max(ink, inkAt(c.x, w - 1.0, gx, gy));
	vec3 color = mix(u_ground, u_ink, ink);
	float halfDepth = u_row[i].w;
	float depth = (local(i, d).y - halfDepth) / halfDepth;
	vec2 fade = u_fade[i];
	return mix(u_haze, color, clamp((depth - fade.x) / (fade.y - fade.x), 0.0, 1.0));
}

void main() {
	vec2 d = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y) - u_size * 0.5;
	vec3 color = shade(d + vec2(0.125, 0.375)) + shade(d + vec2(0.375, -0.125)) + shade(d + vec2(-0.125, -0.375)) + shade(d + vec2(-0.375, 0.125));
	fragColor = vec4(color * 0.25, 1.0);
}
`;

// One period of a row: the word centered, set condensed to the trace's width
// per em, with half a space either side, white on transparent.
const drawTile = (text, short) => {
  const em = measureEm(text);
  const period = (em + measureEm(" ")) * S_PER_EM;
  const rowPx = Math.max(64, Math.min(Math.round(0.45 * short), 1024, MAX_TEXTURE / (period * TEXEL_ASPECT)));
  const canvas = document.createElement("canvas");
  canvas.width = Math.min(MAX_TEXTURE, Math.ceil(rowPx * period * TEXEL_ASPECT));
  canvas.height = Math.ceil(rowPx * (1 + 2 * PAD));
  const context = canvas.getContext("2d");
  const fontPx = ROW_CAP / CAP * rowPx;
  context.font = "700 " + fontPx + "px " + FONT;
  context.textAlign = "center";
  context.fillStyle = "#ffffff";
  context.setTransform(S_PER_EM * canvas.width / (period * fontPx), 0, 0, 1, canvas.width / 2, (PAD + ROW_BASELINE) * rowPx);
  context.fillText(text, 0, 0);
  return {
    canvas,
    period
  };
};
const Walls = ({
  width,
  height,
  text,
  colors,
  rows
}) => {
  const canvasRef = useRef(null);
  const glRef = useRef(null);
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl2", {
      preserveDrawingBuffer: true,
      antialias: false
    });
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error("Word Tunnel shader: " + gl.getShaderInfoLog(shader));
      return shader;
    };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX_SHADER));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, WALL_SHADER));
    gl.bindAttribLocation(program, 0, "a_position");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Word Tunnel program: " + gl.getProgramInfoLog(program));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const anisotropic = gl.getExtension("EXT_texture_filter_anisotropic");
    if (anisotropic) {
      gl.texParameterf(gl.TEXTURE_2D, anisotropic.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    }
    const uniforms = {};
    glRef.current = {
      gl,
      program,
      texture,
      tile: null,
      uniform: name => name in uniforms ? uniforms[name] : uniforms[name] = gl.getUniformLocation(program, name)
    };
    return () => {
      glRef.current = null;
    };
  }, []);
  // Free the GPU context once the canvas has left the page, rather than at
  // garbage collection: the editor remounts its preview on every edit.
  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (canvas.isConnected) return;
      const extension = canvas.getContext("webgl2").getExtension("WEBGL_lose_context");
      if (extension) extension.loseContext();
    };
  }, []);
  useLayoutEffect(() => {
    const state = glRef.current;
    const {
      gl,
      uniform
    } = state;
    const short = Math.min(width, height);
    const key = text + "|" + short;
    if (!state.tile || state.tile.key !== key) {
      const {
        canvas,
        period
      } = drawTile(text, short);
      gl.bindTexture(gl.TEXTURE_2D, state.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
      gl.generateMipmap(gl.TEXTURE_2D);
      state.tile = {
        key,
        period
      };
    }
    const unit = short / 800;
    const plane = [];
    const row = [];
    const fade = [];
    for (const wall of WALLS) {
      const side = wall.rotation % 180 !== 0;
      const lw = side ? height : width;
      const half = (side ? width : height) / 2;
      const k = half / 400;
      // Denser rows on a wall longer than the short side keep the nearest
      // and deepest rows at the study's size, measured against the short side.
      const rowStep = wall.rowStep * k * k / unit;
      const phase = wall.phase + rows - Math.floor(wall.phase + rows);
      // Rows deeper than this sit behind the panel and the haze.
      const last = Math.floor(phase + rowStep / (0.7 * PANEL * half) + 1);
      plane.push(lw / 2, half + wall.vy * k, rowStep, wall.lateral * unit / k);
      row.push(wall.sOffset, phase, last, half);
      fade.push(wall.haze[0] / 400, wall.haze[1] / 400);
    }
    const ground = rgb(colors.ground).map(v => v / 255);
    const ink = rgb(colors.ink).map(v => v / 255);
    gl.viewport(0, 0, width, height);
    gl.useProgram(state.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, state.texture);
    gl.uniform1i(uniform("u_tile"), 0);
    gl.uniform2f(uniform("u_size"), width, height);
    gl.uniform1f(uniform("u_period"), state.tile.period);
    gl.uniform4fv(uniform("u_plane"), plane);
    gl.uniform4fv(uniform("u_row"), row);
    gl.uniform2fv(uniform("u_fade"), fade);
    gl.uniform3fv(uniform("u_ground"), ground);
    gl.uniform3fv(uniform("u_ink"), ink);
    // The haze is the ground with a trace of ink, as measured.
    gl.uniform3fv(uniform("u_haze"), ground.map((v, i) => v + (ink[i] - v) * 0.02));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  return <canvas name="Walls" ref={canvasRef} width={width} height={height} style={{
    position: "absolute",
    left: 0,
    top: 0,
    width,
    height
  }} />;
};

// The format knob. "fill" lays the template out in the project's frame. A shape
// lays it out in the largest frame of that shape that fits inside the
// project's, centered, as the catalog previewed it at that format.
const FORMAT_SHAPES = {
  "16:9": [16, 9],
  "9:16": [9, 16],
  "1:1": [1, 1]
};
const useFormatFrame = format => {
  const config = useVideoConfig();
  const shape = FORMAT_SHAPES[format];
  if (!shape) return config;
  const scale = Math.min(config.width / shape[0], config.height / shape[1]);
  const width = shape[0] * scale;
  const height = shape[1] * scale;
  return Math.abs(width - config.width) < 1 && Math.abs(height - config.height) < 1 ? config : {
    ...config,
    width: Math.round(width),
    height: Math.round(height)
  };
};
const FormatFrame = ({
  format,
  children
}) => {
  const config = useVideoConfig();
  const {
    width,
    height
  } = useFormatFrame(format);
  if (width === config.width && height === config.height) return children;
  return <div style={{
    position: "absolute",
    left: (config.width - width) / 2,
    top: (config.height - height) / 2,
    width,
    height,
    overflow: "hidden"
  }}>
			{children}
		</div>;
};
export default function Project(props) {
  const frame = useCurrentFrame();
  const {
    fps
  } = useVideoConfig();
  const p = {
    ...defaultProps,
    ...props
  };
  const {
    width,
    height
  } = useFormatFrame(p.format);
  const ready = useFontReady();
  const colors = p.preset === "custom" ? p.customColors : PRESETS[p.preset];
  const text = p.text.trim();
  const unit = Math.min(width, height) / 800;
  // The panel word is set at its own width, as in the GIF, and shrinks only to
  // stay within a little more than the panel.
  const panelW = PANEL * width;
  const panelH = PANEL * height;
  const panelSize = Math.min(PANEL_CAP / CAP * unit, 1.2 * panelW / Math.max(measureEm(text), 0.001));
  return <Sequence name="Word Tunnel" from={0} durationInFrames={Math.round(fps * DURATION)} layout="none">
			<FormatFrame format={p.format}>
				<div style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: colors.ground
      }}>
					{ready && text ? <Walls width={width} height={height} text={text} colors={colors} rows={frame / fps * ROWS_PER_SECOND * p.speed} /> : null}
					<div name="Panel" style={{
          position: "absolute",
          left: (width - panelW) / 2,
          top: (height - panelH) / 2,
          width: panelW,
          height: panelH,
          background: colors.panel
        }} />
					<svg width={width} height={height} style={{
          position: "absolute",
          left: 0,
          top: 0
        }}>
						<text x={width / 2} y={height / 2 + PANEL_BASELINE * unit} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={panelSize} fill={colors.ink}>
							{text}
						</text>
					</svg>
				</div>
			</FormatFrame>
		</Sequence>;
}