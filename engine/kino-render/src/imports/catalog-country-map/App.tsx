import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Easing, Sequence, useCurrentFrame, useDelayRender, useVideoConfig } from "remotion";
import { FONT as FILM_FONT } from "../../lib/style";
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { z } from "zod";
// GTA film: one type system, so the map uses the film face (Arimo) instead of Inter Tight.
const FONT = FILM_FONT;
export const schema = z.object({
  look: z.enum(["night", "atlas"]),
  format: z.enum(["fill", "16:9", "9:16", "1:1"]),
  country: z.string().describe("A country's name or ISO code, e.g. Greece, GRC or GR"),
  title: z.string().describe("Leave empty to use the country's name"),
  facts: z.string().describe("__remotion-textarea"),
  capital: z.string().describe("Leave empty to use the capital's name"),
  showCapital: z.boolean(),
  neighbors: z.boolean(),
  flag: z.boolean(),
  accent: z.string().describe("__remotion-color"),
  zoom: z.number().min(0.7).max(1.25)
});
export const defaultProps = {
  look: "night",
  format: "fill",
  country: "India",
  title: "",
  facts: "",
  capital: "",
  showCapital: false,
  neighbors: true,
  flag: false,
  accent: "#d8141c",
  zoom: 1
};

// Seconds. The globe turns and the country lights up, the camera dives and
// stops, then the panel writes on and the whole map holds as the end frame.
const DURATION = 9;
const LIGHT = 0.5;
const DIVE_START = 0.7;
const DIVE_END = 3.9;
const WRITE = 3.6;
const LOOKS = {
  night: {
    space: "#04070c",
    ocean: "#0b1926",
    land: "#25303d",
    ink: "#eef2f6",
    muted: "rgba(238, 242, 246, 0.62)",
    line: "214, 226, 240",
    coast: 0.26,
    border: 0.34,
    graticule: 0.055,
    atmosphere: "96, 156, 230",
    shade: "0, 0, 0",
    targetFill: 0.26,
    outline: 0,
    scrim: [4, 7, 12],
    halo: "rgba(4, 7, 12, 0.85)"
  },
  atlas: {
    space: "#ebe6da",
    ocean: "#c6d6dc",
    land: "#f7f3ea",
    ink: "#1d2328",
    muted: "rgba(29, 35, 40, 0.62)",
    line: "58, 50, 40",
    coast: 0.32,
    border: 0.4,
    graticule: 0.08,
    atmosphere: "150, 180, 196",
    shade: "60, 70, 80",
    targetFill: 0.45,
    outline: 0.45,
    scrim: [235, 230, 218],
    halo: "rgba(247, 243, 234, 0.9)"
  }
};
const catalogFile = path => "https://files." + (location.hostname.endsWith("dev.kino.ai") ? "dev.kino.ai" : location.hostname.endsWith("preview.kino.ai") ? "preview.kino.ai" : "kino.ai") + "/templates/catalog/" + path;
const DATA = catalogFile("country-map/v1/");
const RAD = Math.PI / 180;
// Never closer than this: Natural Earth holds no finer detail.
const MIN_KM_PER_PX = 0.06;
const EARTH_KM = 6371;
const clamp01 = value => Math.max(0, Math.min(1, value));
const progress = (t, from, to, easing) => easing(clamp01((t - from) / (to - from)));
const turnEase = Easing.bezier(0.42, 0, 0.22, 1);
const diveEase = Easing.bezier(0.55, 0, 0.18, 1);
const mix = (a, b, amount) => {
  const parse = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const [x, y] = [parse(a), parse(b)];
  return "rgb(" + x.map((value, i) => Math.round(value + (y[i] - value) * amount)).join(", ") + ")";
};
const withAlpha = (hex, alpha) => "rgba(" + [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(", ") + ", " + alpha + ")";

// Data files load once per session; a failed one may be retried.
const files = new Map();
const fetchJson = file => {
  if (!files.has(file)) {
    files.set(file, fetch(DATA + file).then(response => {
      if (!response.ok) throw new Error("Country map data " + file + ": " + response.status);
      return response.json();
    }).catch(error => {
      files.delete(file);
      throw error;
    }));
  }
  return files.get(file);
};
const fold = text => (text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const findCountry = (geometries, query) => {
  const q = fold(query);
  if (!q) return null;
  return geometries.find(g => fold(g.id) === q || fold(g.properties.a2) === q) || geometries.find(g => fold(g.properties.name) === q || fold(g.properties.short) === q) || geometries.find(g => fold(g.properties.name).startsWith(q)) || null;
};
const toUnit = ([lon, lat]) => {
  const c = Math.cos(lat * RAD);
  return [c * Math.cos(lon * RAD), c * Math.sin(lon * RAD), Math.sin(lat * RAD)];
};
const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
// A cap around some points, to skip shapes the camera cannot see.
const capOf = points => {
  let x = 0,
    y = 0,
    z = 0;
  const units = points.map(toUnit);
  for (const u of units) {
    x += u[0];
    y += u[1];
    z += u[2];
  }
  const length = Math.hypot(x, y, z) || 1;
  const center = [x / length, y / length, z / length];
  let radius = 0;
  for (const u of units) radius = Math.max(radius, angle(u, center));
  return {
    center,
    radius
  };
};
const decode = (arc, transform) => {
  const [kx, ky] = transform.scale;
  const [tx, ty] = transform.translate;
  let x = 0,
    y = 0;
  return arc.map(([dx, dy]) => [(x += dx) * kx + tx, (y += dy) * ky + ty]);
};

// Arcs thinned to points at least epsilon degrees apart, for levels of
// detail. Seam points are always kept so seams stay where they are.
const onSeam = point => Math.abs(point[0]) > 179.999 || point[1] < -89.999;
const seam = (a, b) => Math.abs(a[0]) > 179.999 && Math.abs(b[0]) > 179.999 || a[1] < -89.999 && b[1] < -89.999;
const thin = (arc, epsilon) => {
  if (!epsilon || arc.length <= 2) return arc;
  const kept = [arc[0]];
  let [lastX, lastY] = arc[0];
  for (let i = 1; i < arc.length - 1; i++) {
    const [x, y] = arc[i];
    const dx = (x - lastX) * Math.cos(y * RAD);
    if (dx * dx + (y - lastY) ** 2 >= epsilon * epsilon || onSeam(arc[i])) {
      kept.push(arc[i]);
      lastX = x;
      lastY = y;
    }
  }
  kept.push(arc[arc.length - 1]);
  return kept;
};
// Level k keeps points 0.002 * 2^k degrees apart; -1 is every point.
const levelFor = scale => Math.max(-1, Math.min(9, Math.floor(Math.log2(0.6 / (scale * 0.002 * RAD)))));

// The globe-level topology with the target's detail cells patched in. Every arc
// is a stretch of coast or a border; a border is shared by two countries and
// drawn once. Seams Natural Earth cuts along the antimeridian and the south pole
// are filled but never stroked. Shapes are built per level of detail on demand.
let globeArcs = null;
const buildWorld = (topology, target, cells) => {
  if (!globeArcs) globeArcs = topology.arcs.map(arc => decode(arc, topology.transform));
  const arcs = globeArcs.slice();
  for (const cell of cells) for (const index of Object.keys(cell.arcs)) arcs[index] = decode(cell.arcs[index], topology.transform);
  const geometries = topology.objects.countries.geometries;
  const targetIndex = geometries.findIndex(geometry => geometry.id === target.id);
  const users = arcs.map(() => new Set());
  const polygonArcs = geometries.map((geometry, country) => {
    const polygons = geometry.type === "Polygon" ? [geometry.arcs] : geometry.arcs;
    for (const rings of polygons) for (const ring of rings) for (const index of ring) users[index < 0 ? ~index : index].add(country);
    return polygons;
  });
  const levels = new Map();
  const at = level => {
    if (levels.has(level)) return levels.get(level);
    const levelArcs = arcs.map(arc => thin(arc, level < 0 ? 0 : 0.002 * 2 ** level));
    const ring = indexes => {
      const points = [];
      for (const index of indexes) {
        const arc = index < 0 ? levelArcs[~index].slice().reverse() : levelArcs[index];
        for (let i = points.length ? 1 : 0; i < arc.length; i++) points.push(arc[i]);
      }
      return points;
    };
    // A ring thinned below a triangle has no area left at this level, and
    // clipping one to the horizon can flood the whole hemisphere: leave it out.
    const countries = polygonArcs.map(polygons => polygons.flatMap(rings => {
      const [outer, ...holes] = rings.map(ring);
      if (outer.length < 4) return [];
      return [{
        type: "Polygon",
        coordinates: [outer, ...holes.filter(hole => hole.length >= 4)],
        cap: capOf(outer)
      }];
    }));
    const lines = {
      coast: [],
      border: [],
      target: []
    };
    levelArcs.forEach((arc, index) => {
      if (!users[index].size) return;
      const pieces = [];
      let piece = [arc[0]];
      for (let i = 1; i < arc.length; i++) {
        if (seam(arc[i - 1], arc[i])) {
          if (piece.length > 1) pieces.push(piece);
          piece = [arc[i]];
        } else piece.push(arc[i]);
      }
      if (piece.length > 1) pieces.push(piece);
      for (const coordinates of pieces) {
        const line = {
          type: "LineString",
          coordinates,
          cap: capOf(coordinates)
        };
        (users[index].size > 1 ? lines.border : lines.coast).push(line);
        if (users[index].has(targetIndex)) lines.target.push(line);
      }
    });
    const shapes = {
      countries,
      polygons: countries.flat(),
      target: countries[targetIndex],
      lines
    };
    levels.set(level, shapes);
    return shapes;
  };
  const countries = geometries.map(geometry => ({
    ...geometry.properties,
    id: geometry.id
  }));
  return {
    countries,
    target: countries[targetIndex],
    targetIndex,
    at
  };
};
const worlds = new Map();
const loadWorld = async query => {
  const topology = await fetchJson("countries.json");
  const geometries = topology.objects.countries.geometries;
  // Preview knobs rewrite defaultProps, so the fallback must stay independent of them.
  const target = findCountry(geometries, query) || findCountry(geometries, "GRC");
  if (!worlds.has(target.id)) {
    worlds.set(target.id, Promise.all(target.properties.cells.map(cell => fetchJson("cells/" + cell + ".json"))).then(cells => buildWorld(topology, target, cells)));
  }
  return worlds.get(target.id);
};

// A frame waits for the borders until React has drawn them, not just loaded them.
const useWorld = query => {
  const {
    delayRender,
    continueRender,
    cancelRender
  } = useDelayRender();
  const [loaded, setLoaded] = useState(null);
  useLayoutEffect(() => {
    const handle = delayRender("Loading country borders");
    let cancelled = false;
    // A superseded load only releases its frame; it never fails the current one.
    loadWorld(query).then(world => {
      if (cancelled) continueRender(handle);else setLoaded({
        world,
        handle
      });
    }, error => {
      if (cancelled) continueRender(handle);else cancelRender(error);
    });
    return () => {
      cancelled = true;
    };
  }, [query]);
  useLayoutEffect(() => {
    if (loaded) continueRender(loaded.handle);
  }, [loaded]);
  return loaded ? loaded.world : null;
};
const images = new Map();
const loadImage = src => {
  if (!images.has(src)) {
    images.set(src, new Promise(resolve => {
      const image = new window.Image();
      image.crossOrigin = "anonymous";
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = src;
    }));
  }
  return images.get(src);
};

// Where things sit in each frame shape. Landscape: the panel on the left and
// the country fitted to the right. Portrait and square: the country above, the
// panel along the bottom with the facts in columns.
const layoutFor = (width, height) => {
  const short = Math.min(width, height);
  const u = short / 1080;
  const margin = Math.round(84 * u);
  if (width / height > 1.2) {
    const panelWidth = Math.round(500 * u);
    return {
      u,
      margin,
      columns: false,
      panel: {
        left: margin,
        top: margin,
        width: panelWidth
      },
      map: {
        x0: margin + panelWidth + Math.round(80 * u),
        y0: margin,
        x1: width - margin,
        y1: height - margin
      },
      scrim: {
        side: "left",
        reach: margin + panelWidth + Math.round(420 * u)
      }
    };
  }
  const panelHeight = Math.round((80 + 30 + 64) * u);
  const bottom = height / width > 1.2 ? Math.round(height * 0.12) : margin;
  const top = height - bottom - panelHeight;
  return {
    u,
    margin,
    columns: true,
    panel: {
      left: margin,
      top,
      width: width - 2 * margin
    },
    map: {
      x0: margin,
      y0: margin + (height / width > 1.2 ? Math.round(height * 0.04) : 0),
      x1: width - margin,
      y1: top - Math.round(56 * u)
    },
    scrim: {
      side: "bottom",
      reach: height - top + Math.round(320 * u)
    }
  };
};

// The camera at a time: the globe turns the country toward its final place on
// screen, then dives in log scale and stops on it, fitted to the map area. The
// turn and the globe's slide share one progress, so the country travels to its
// place in a near-straight line however fast the zoom grows, never overshooting.
const cameraFor = (target, layout, width, height, zoom) => {
  const [lon, lat, hw, hh] = target.view;
  const {
    map,
    u
  } = layout;
  const fit = Math.min((map.x1 - map.x0) / (2 * hw), (map.y1 - map.y0) / (2 * hh)) * 0.86 * zoom;
  const close = Math.min(fit, EARTH_KM / MIN_KM_PER_PX * u);
  const globe = Math.min(width, height) * 0.38;
  const start = [lon - 62, Math.max(-24, Math.min(24, lat)) * 0.75];
  const away = geoInterpolate([lon, lat], start);
  const turned = geoDistance([lon, lat], start);
  const end = {
    x: Math.round((map.x0 + map.x1) / 2),
    y: Math.round((map.y0 + map.y1) / 2)
  };
  return t => {
    const r = progress(t, 0, DIVE_END, turnEase);
    const d = progress(t, DIVE_START, DIVE_END, diveEase);
    const scale = globe * Math.pow(close / globe, d);
    const offset = Math.sin(turned) * globe * (1 - r);
    const [cLon, cLat] = r >= 1 ? [lon, lat] : away(Math.asin(Math.min(1, offset / scale)) / turned);
    return {
      lon: cLon,
      lat: cLat,
      scale,
      dive: d,
      x: width / 2 + (end.x - width / 2) * r,
      y: height / 2 + (end.y - height / 2) * r
    };
  };
};
const projectionFor = (camera, width, height) => geoOrthographic().rotate([-camera.lon, -camera.lat]).scale(camera.scale).translate([camera.x, camera.y]).clipAngle(90).clipExtent([[-8, -8], [width + 8, height + 8]]);

// Canvas path calls with points closer than half a pixel merged, so detail the
// frame cannot show costs nothing to draw.
const thinned = context => {
  let lastX = 0,
    lastY = 0,
    pending = null;
  const flush = () => {
    if (pending) context.lineTo(pending[0], pending[1]);
    pending = null;
  };
  return {
    flush,
    moveTo(x, y) {
      flush();
      context.moveTo(x, y);
      lastX = x;
      lastY = y;
    },
    lineTo(x, y) {
      if ((x - lastX) ** 2 + (y - lastY) ** 2 < 0.25) {
        pending = [x, y];
        return;
      }
      pending = null;
      context.lineTo(x, y);
      lastX = x;
      lastY = y;
    },
    // Only rings close paths, and only fills draw rings; a fill closes its
    // subpaths itself, and an explicit closePath costs far more.
    closePath: flush,
    arc(x, y, r, a0, a1) {
      context.arc(x, y, r, a0, a1);
    }
  };
};
const drawMap = (context, {
  world,
  camera,
  width,
  height,
  look,
  accent,
  lit,
  layout
}) => {
  const {
    u
  } = layout;
  const proxy = thinned(context);
  // The sphere and graticule are resampled along their curves. Borders are
  // dense enough to draw straight, and only shapes that cross the horizon pay
  // for clipping to it; the canvas clips everything to the frame.
  const path = geoPath(projectionFor(camera, width, height), proxy);
  const straight = () => geoOrthographic().rotate([-camera.lon, -camera.lat]).scale(camera.scale).translate([camera.x, camera.y]).precision(0);
  const clipped = geoPath(straight().clipAngle(90), proxy);
  const open = geoPath(straight().preclip(stream => stream), proxy);
  const view = toUnit([camera.lon, camera.lat]);
  const farthest = Math.max(...[[0, 0], [width, 0], [0, height], [width, height]].map(([x, y]) => Math.hypot(x - camera.x, y - camera.y)));
  const reach = farthest >= camera.scale ? Math.PI / 2 : Math.asin(farthest / camera.scale);
  const shapes = world.at(levelFor(camera.scale));
  const trace = shapes => {
    context.beginPath();
    for (const shape of shapes) {
      const distance = angle(shape.cap.center, view);
      if (distance - shape.cap.radius > reach + 0.01) continue;
      (distance + shape.cap.radius < Math.PI / 2 - 0.01 ? open : clipped)(shape);
    }
    proxy.flush();
  };
  const hairline = Math.max(1, Math.round(u));
  // How much of the globe's own light and air to draw: all of it while the
  // globe is whole, none once its edge is far outside the frame. Canvas
  // gradients are dithered in a fixed pattern that turns into a plaid when the
  // frame is shown scaled down, so the close-up is drawn in flat color only.
  const globeness = clamp01(Math.min(width, height) * 0.9 / camera.scale);
  const air = globeness * globeness * (3 - 2 * globeness) * clamp01((globeness - 0.2) / 0.2);
  context.fillStyle = look.space;
  context.fillRect(0, 0, width, height);
  // Atmosphere: a soft rim of light outside the limb while the globe is whole.
  if (air > 0) {
    const glow = context.createRadialGradient(camera.x, camera.y, camera.scale, camera.x, camera.y, camera.scale * 1.16);
    glow.addColorStop(0, "rgba(" + look.atmosphere + ", " + 0.32 * air + ")");
    glow.addColorStop(1, "rgba(" + look.atmosphere + ", 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
  }
  context.beginPath();
  path({
    type: "Sphere"
  });
  proxy.flush();
  context.fillStyle = look.ocean;
  context.fill();
  context.lineWidth = hairline;
  context.strokeStyle = "rgba(" + look.line + ", " + look.graticule + ")";
  context.beginPath();
  path(geoGraticule10());
  proxy.flush();
  context.stroke();

  // All land in one fill, so neighbors meet without a seam.
  trace(shapes.polygons);
  context.fillStyle = look.land;
  context.fill("evenodd");
  if (lit) {
    trace(shapes.target);
    context.fillStyle = withAlpha(accent, look.targetFill);
    context.fill("evenodd");
  }
  context.lineJoin = "round";
  context.lineCap = "round";
  trace(shapes.lines.coast);
  context.strokeStyle = "rgba(" + look.line + ", " + look.coast + ")";
  context.stroke();
  trace(shapes.lines.border);
  context.strokeStyle = "rgba(" + look.line + ", " + look.border + ")";
  context.stroke();
  if (lit) {
    trace(shapes.lines.target);
    context.lineWidth = Math.max(1, Math.round(2 * u));
    context.strokeStyle = look.outline ? mix(accent, look.ink, look.outline) : accent;
    context.shadowColor = withAlpha(accent, 0.4);
    context.shadowBlur = 6 * u;
    context.stroke();
    context.shadowBlur = 0;
    context.shadowColor = "transparent";
  }

  // The globe's own light: brighter toward the upper left, darker at the limb.
  if (air > 0) {
    const shade = context.createRadialGradient(camera.x - camera.scale * 0.35, camera.y - camera.scale * 0.4, camera.scale * 0.1, camera.x, camera.y, camera.scale);
    shade.addColorStop(0, "rgba(" + look.shade + ", 0)");
    shade.addColorStop(1, "rgba(" + look.shade + ", " + 0.4 * air + ")");
    context.beginPath();
    path({
      type: "Sphere"
    });
    proxy.flush();
    context.fillStyle = shade;
    context.fill();
    const haze = context.createRadialGradient(camera.x, camera.y, camera.scale * 0.9, camera.x, camera.y, camera.scale);
    haze.addColorStop(0, "rgba(" + look.atmosphere + ", 0)");
    haze.addColorStop(1, "rgba(" + look.atmosphere + ", " + 0.16 * air + ")");
    context.fillStyle = haze;
    context.fill();
  }
};

// A scrim under the panel so the type reads over any map, coming in with the
// dive and falling off along a cosine. Its alpha carries a fixed dither: drawn
// as a canvas gradient over a dark map it lands on 8-bit steps that read as
// vertical stripes, and grain added afterwards hides them only at full size, not
// once the frame is scaled or encoded.
const Scrim = ({
  layout,
  look,
  width,
  height,
  strength
}) => {
  const ref = useRef(null);
  const {
    side,
    reach
  } = layout.scrim;
  const w = side === "left" ? Math.min(width, reach) : width;
  const h = side === "left" ? height : Math.min(height, reach);
  useLayoutEffect(() => {
    const context = ref.current.getContext("2d");
    const image = context.createImageData(w, h);
    const [r, g, b] = look.scrim;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const along = side === "left" ? x : h - 1 - y;
        // An integer hash, so the dither has no tile to repeat.
        let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
        n = Math.imul(n ^ n >>> 13, 1274126177);
        const noise = ((n ^ n >>> 16) >>> 0) / 4294967296 - 0.5;
        const k = (y * w + x) * 4;
        image.data[k] = r;
        image.data[k + 1] = g;
        image.data[k + 2] = b;
        image.data[k + 3] = 255 * 0.8 * 0.5 * (1 + Math.cos(Math.PI * along / reach)) + noise * 12;
      }
    }
    context.putImageData(image, 0, 0);
  }, [side, reach, w, h, look]);
  return <canvas name="Scrim" ref={ref} width={w} height={h} style={{
    position: "absolute",
    left: 0,
    ...(side === "left" ? {
      top: 0
    } : {
      bottom: 0
    }),
    width: w,
    height: h,
    opacity: strength
  }} />;
};
const MapCanvas = props => {
  const ref = useRef(null);
  const {
    camera,
    width,
    height
  } = props;
  useLayoutEffect(() => {
    const context = ref.current.getContext("2d");
    drawMap(context, props);
  }, [props.world, camera.lon, camera.lat, camera.scale, camera.x, camera.y, width, height, props.look, props.accent, props.lit, props.layout]);
  return <canvas name="Map" ref={ref} width={width} height={height} style={{
    position: "absolute",
    left: 0,
    top: 0,
    width,
    height
  }} />;
};
const graphemes = text => Array.from(new Intl.Segmenter("en", {
  granularity: "grapheme"
}).segment(text), part => part.segment);

// Text that writes on in place: the full line holds its box from the start.
const WriteOn = ({
  text,
  frame,
  start,
  style
}) => {
  const parts = graphemes(text);
  const count = frame < start ? 0 : Math.min(parts.length, frame - start + 1);
  return <span style={style}>
			{parts.slice(0, count).join("")}
			<span style={{
      opacity: 0
    }}>{parts.slice(count).join("")}</span>
		</span>;
};
const Flag = ({
  file,
  aspect,
  height
}) => {
  const ref = useRef(null);
  const {
    delayRender,
    continueRender
  } = useDelayRender();
  const [loaded, setLoaded] = useState(null);
  const width = Math.round(height * Math.max(1, Math.min(2, aspect)));
  useLayoutEffect(() => {
    const handle = delayRender("Loading flag");
    let cancelled = false;
    loadImage(DATA + "flags/" + file).then(image => {
      if (cancelled) continueRender(handle);else setLoaded({
        image,
        handle
      });
    });
    return () => {
      cancelled = true;
    };
  }, [file]);
  useLayoutEffect(() => {
    const context = ref.current.getContext("2d");
    context.clearRect(0, 0, width, height);
    if (loaded && loaded.image) context.drawImage(loaded.image, 0, 0, width, height);
  }, [loaded, width, height]);
  useLayoutEffect(() => {
    if (loaded) continueRender(loaded.handle);
  }, [loaded]);
  return <canvas name="Flag" ref={ref} width={width} height={height} style={{
    width,
    height,
    flex: "none",
    boxShadow: "0 0 0 1px rgba(128, 128, 128, 0.35)"
  }} />;
};
const parseFacts = text => text.split("\n").map(line => line.split(",")).filter(parts => parts.length >= 2 && parts[0].trim()).map(([label, ...rest]) => ({
  label: label.trim(),
  value: rest.join(",").trim()
}));

// Neighbor names, placed once on the end frame in the middle of each
// neighbor's largest visible piece, where they have room and clear the capital.
const labelsFor = (world, camera, layout, width, height, avoid) => {
  const {
    map,
    u
  } = layout;
  const size = 21 * u;
  const projection = projectionFor(camera, width, height).clipExtent([[map.x0, map.y0], [map.x1, map.y1]]);
  const path = geoPath(projection);
  const view = toUnit([camera.lon, camera.lat]);
  const reach = Math.asin(Math.min(1, Math.hypot(width, height) / camera.scale));
  const shapes = world.at(-1);
  const candidates = [];
  world.countries.forEach((country, index) => {
    if (index === world.targetIndex) return;
    let best = null;
    for (const polygon of shapes.countries[index]) {
      if (angle(polygon.cap.center, view) - polygon.cap.radius > reach) continue;
      const area = path.area(polygon);
      if (!best || area > best.area) best = {
        polygon,
        area
      };
    }
    if (!best) return;
    const name = country.short || country.name;
    const textWidth = name.length * size * 0.56;
    if (best.area < textWidth * size * 4) return;
    const [[x0, y0], [x1, y1]] = path.bounds(best.polygon);
    if (x1 - x0 < textWidth * 1.2 || y1 - y0 < size * 2) return;
    const [x, y] = path.centroid(best.polygon);
    const box = {
      x0: x - textWidth / 2 - size * 0.4,
      y0: y - size,
      x1: x + textWidth / 2 + size * 0.4,
      y1: y + size
    };
    if (box.x0 < map.x0 || box.x1 > map.x1 || box.y0 < map.y0 || box.y1 > map.y1) return;
    candidates.push({
      name,
      x: Math.round(x),
      y: Math.round(y),
      area: best.area,
      box
    });
  });
  const overlaps = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  const placed = [];
  for (const label of candidates.sort((a, b) => b.area - a.area)) {
    if (placed.length < 8 && !avoid.some(box => overlaps(box, label.box)) && !placed.some(other => overlaps(other.box, label.box))) placed.push(label);
  }
  return placed;
};
const CountryScene = ({
  world,
  props
}) => {
  const frame = useCurrentFrame();
  const {
    fps,
    width,
    height
  } = useFormatFrame(props.format);
  const t = frame / fps;
  const look = LOOKS[props.look] || LOOKS.night;
  const accent = /^#[0-9a-f]{6}$/i.test(props.accent) ? props.accent : defaultProps.accent;
  // The default facts are Greece's; another country keeps only what the data knows.
  const capital = world.target.capital;
  const ownFacts = props.facts !== "Capital, Athens\nPopulation, 10.4 million\nArea, 131,957 km²" || world.target.id === "GRC";
  const facts = parseFacts(ownFacts ? props.facts : capital ? "Capital, " + capital[0] : "");
  const layout = useMemo(() => layoutFor(width, height), [width, height]);
  const {
    u
  } = layout;
  const cameraAt = useMemo(() => cameraFor(world.target, layout, width, height, props.zoom), [world, layout, width, height, props.zoom]);
  const camera = cameraAt(t);
  const settled = cameraAt(DIVE_END);
  const lit = t >= LIGHT;
  const landed = t >= DIVE_END;
  const write = Math.round(WRITE * fps);
  // GTA film: title "none" hides the write-on title (the caption names the country).
  const title = props.title === "none" ? "" : props.title.trim() || world.target.name;
  const capitalName = props.capital.trim() || (capital ? capital[0] : "");
  const capitalPoint = capital ? projectionFor(settled, width, height)([capital[1], capital[2]]) : null;
  const {
    map,
    panel
  } = layout;
  const capitalWidth = capitalName.length * 15 * u;
  const capitalLeft = capitalPoint && capitalPoint[0] + capitalWidth + 40 * u > map.x1;
  const capitalBox = props.showCapital && capitalPoint ? {
    x0: capitalPoint[0] - (capitalLeft ? capitalWidth + 40 * u : 20 * u),
    x1: capitalPoint[0] + (capitalLeft ? 20 * u : capitalWidth + 40 * u),
    y0: capitalPoint[1] - 24 * u,
    y1: capitalPoint[1] + 24 * u
  } : null;
  const labels = useMemo(() => props.neighbors ? labelsFor(world, settled, layout, width, height, capitalBox ? [capitalBox] : []) : [], [world, layout, width, height, props.zoom, props.neighbors, props.showCapital, capitalName]);
  const factStart = i => write + 10 + i * 8;
  return <div name="Country Map" style={{
    position: "absolute",
    width,
    height,
    overflow: "hidden",
    backgroundColor: look.space,
    fontFamily: FONT,
    color: look.ink
  }}>
			<MapCanvas world={world} camera={camera} width={width} height={height} look={look} accent={accent} lit={lit} layout={layout} />
			{camera.dive > 0 ? <Scrim layout={layout} look={look} width={width} height={height} strength={camera.dive} /> : null}
			{landed ? labels.map(label => <div key={label.name} name={"Label " + label.name} style={{
      position: "absolute",
      left: label.x,
      top: label.y,
      translate: "-50% -50%",
      fontSize: Math.round(21 * u),
      fontWeight: 500,
      letterSpacing: "0.01em",
      color: look.muted,
      whiteSpace: "nowrap"
    }}>
					{label.name}
				</div>) : null}
			{landed && props.showCapital && capitalPoint ? <div name="Capital" style={{
      position: "absolute",
      left: Math.round(capitalPoint[0]),
      top: Math.round(capitalPoint[1])
    }}>
					<div style={{
        position: "absolute",
        left: -Math.round(13 * u),
        top: -Math.round(13 * u),
        width: Math.round(26 * u),
        height: Math.round(26 * u),
        borderRadius: "50%",
        boxShadow: "inset 0 0 0 " + Math.max(1, Math.round(1.5 * u)) + "px " + withAlpha(accent, 0.6)
      }} />
					<div style={{
        position: "absolute",
        left: -Math.round(6 * u),
        top: -Math.round(6 * u),
        width: Math.round(12 * u),
        height: Math.round(12 * u),
        borderRadius: "50%",
        backgroundColor: accent,
        boxShadow: "0 0 0 " + Math.max(1, Math.round(2.5 * u)) + "px " + look.space
      }} />
					<div style={{
        position: "absolute",
        top: 0,
        left: capitalLeft ? -Math.round(24 * u) : Math.round(24 * u),
        translate: capitalLeft ? "-100% -50%" : "0 -50%",
        fontSize: Math.round(27 * u),
        fontWeight: 500,
        letterSpacing: "-0.005em",
        whiteSpace: "nowrap",
        textShadow: "0 0 " + Math.round(3 * u) + "px " + look.halo + ", 0 0 " + Math.round(10 * u) + "px " + look.halo
      }}>
						<WriteOn text={capitalName} frame={frame} start={Math.round(DIVE_END * fps)} />
					</div>
				</div> : null}
			<div name="Panel" style={{
      position: "absolute",
      left: panel.left,
      top: panel.top,
      width: panel.width
    }}>
				<div style={{
        display: "flex",
        alignItems: "center",
        gap: Math.round(28 * u),
        justifyContent: layout.columns ? "flex-start" : "space-between"
      }}>
					<WriteOn text={title} frame={frame} start={write} style={{
          fontSize: Math.round(76 * u),
          fontWeight: 600,
          letterSpacing: "-0.02em",
          lineHeight: 1.05,
          whiteSpace: "nowrap"
        }} />
					{props.flag && world.target.flag ? <div style={{
          opacity: frame >= write ? 1 : 0
        }}>
							<Flag file={world.target.flag[0]} aspect={world.target.flag[1]} height={Math.round(46 * u)} />
						</div> : null}
				</div>
				<div style={{
        display: "flex",
        flexDirection: layout.columns ? "row" : "column",
        gap: layout.columns ? Math.round(40 * u) : 0,
        marginTop: Math.round(30 * u)
      }}>
					{facts.map((fact, i) => <div key={i} name={"Fact " + fact.label} style={{
          display: "flex",
          flexDirection: layout.columns ? "column" : "row",
          justifyContent: "space-between",
          gap: layout.columns ? Math.round(6 * u) : Math.round(24 * u),
          flex: layout.columns ? "1 1 0" : "none",
          padding: layout.columns ? Math.round(14 * u) + "px 0 0" : Math.round(15 * u) + "px 0",
          borderTop: Math.max(1, Math.round(u)) + "px solid " + (frame >= factStart(i) ? "rgba(" + look.line + ", 0.24)" : "transparent"),
          fontSize: Math.round((layout.columns ? 26 : 27) * u),
          letterSpacing: "-0.005em",
          lineHeight: 1.2
        }}>
							<WriteOn text={fact.label} frame={frame} start={factStart(i)} style={{
            color: look.muted,
            fontWeight: 400,
            fontSize: layout.columns ? Math.round(21 * u) : undefined
          }} />
							<WriteOn text={fact.value} frame={frame} start={factStart(i) + graphemes(fact.label).length} style={{
            fontWeight: 500,
            fontVariantNumeric: "tabular-nums",
            whiteSpace: "nowrap"
          }} />
						</div>)}
				</div>
			</div>
			<div name="Credit" style={{
      position: "absolute",
      right: Math.round(24 * u),
      bottom: Math.round(18 * u),
      fontSize: Math.max(10, Math.round(12.5 * u)),
      color: look.muted,
      opacity: 0.8
    }}>
				Natural Earth
			</div>
		</div>;
};
const CountryMap = props => {
  const {
    width,
    height
  } = useFormatFrame(props.format);
  const world = useWorld(props.country);
  const look = LOOKS[props.look] || LOOKS.night;
  if (!world) return <div name="Country Map" style={{
    position: "absolute",
    width,
    height,
    backgroundColor: look.space
  }} />;
  return <CountryScene world={world} props={props} />;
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
  const {
    fps
  } = useVideoConfig();
  const p = {
    ...defaultProps,
    ...props
  };
  return <Sequence name="Country Map" from={0} durationInFrames={Math.round(fps * DURATION)} layout="none">
			<FormatFrame format={p.format}>
				<CountryMap {...p} />
			</FormatFrame>
		</Sequence>;
}