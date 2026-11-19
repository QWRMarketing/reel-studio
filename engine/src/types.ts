// Storyboard schema. One JSON file per video (public/projects/<slug>/storyboard.json) drives the whole render.
// Times are seconds on the final timeline, except fields marked "after the shot starts". Asset paths are relative to public/.

export type Word = {text: string; start: number; end: number};

export type SizeClass = 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type TextColor = 'white' | 'charcoal' | 'black' | 'red' | 'green' | 'yellow' | 'cyan' | 'teal' | 'navy' | 'blue';
/** sans = caption grotesque, serif = italic serif, condensed = film-title caps, display = brand display face (BRAND.md). */
export type FontRole = 'sans' | 'serif' | 'condensed' | 'display';

export type WordStyle = {
  size?: SizeClass;
  color?: TextColor;
  font?: FontRole;
  /** Replace the word with a logo image (e.g. company wordmark). */
  logo?: string;
  /** Letter-spacing in em (house sans default −0.025). */
  tracking?: number;
  weight?: 'regular' | 'medium' | 'bold' | 'black';
  /** Reveal characters across the word's spoken span ("1" → "1." → "1.4"). */
  build?: 'chars';
  /** Highlighter (yellow / tan) or solid bar (black / red / white, joined across words) wiping in behind the word on its onset. */
  mark?: 'yellow' | 'tan' | 'black' | 'red' | 'white';
  /** Special fills. knockout uses `fillImage` (an image inside the letters). */
  fill?: 'chrome' | 'rgb-split' | 'outline' | 'knockout';
  fillImage?: string;
  upper?: boolean;
  /** Punch-word entry: 1.9× → 1× in 4 frames, one decaying shake, then dead still. Pair with an impact SFX. */
  slam?: boolean;
  /** Solid box behind the word, on with the word (no wipe), ink inverted: white box → black text (edo keyword), black → white. */
  box?: 'white' | 'black';
  /** A line struck through the word, drawn over 5 frames starting `strike` seconds after the word's onset (0 = on onset). */
  strike?: number;
};

/** Where a phrase sits. x/y are 0..1 of the frame. */
export type PhraseLayout =
  | {mode: 'row'; y?: number} // words spread across the width with big gaps
  | {mode: 'center'; y?: number; wrap?: number} // one centred line that re-centres as it grows; wrap = max line width (0..1 of the frame), lines break by width
  | {mode: 'flank'; y?: number; gap?: number; split?: number} // words before `split` left of a centre gap, rest right
  | {mode: 'stack'; align: 'left' | 'right'; x: number; y: number} // one word per line, tight leading
  | {mode: 'free'; x: number; y: number; align?: 'left' | 'center' | 'right'};

export type Phrase = {
  /** Inclusive word indices into storyboard.words. */
  from: number;
  to: number;
  layout?: PhraseLayout;
  /** Per-word overrides keyed by absolute word index. Default is S / white / sans. */
  style?: Record<string, WordStyle>;
  /** Default colour for the whole phrase (charcoal on paper/white shots). */
  color?: TextColor;
  /** Default style for every word in the phrase (merged under per-word `style`). */
  base?: WordStyle;
  /** Hold the phrase until this time instead of clearing at the next phrase. */
  until?: number;
  /** Render behind the subject: needs `media.matte` on the shot under it. */
  behind?: boolean;
  /** Red/cyan flicker for 3 frames whenever a cut happens under the locked phrase. */
  flicker?: boolean;
  /** Soft dark backdrop (0–1 opacity) behind the phrase, for white text over bright or busy footage. */
  scrim?: number;
  /** Rounded dark pill (0–1 opacity) behind each line: small captions over a bright receipt (edo). */
  pill?: number;
  /** Darken the whole frame by this much (0–1) while the phrase is up, fading in over 6 frames (edo stats, titles, logos). */
  dim?: number;
  /** The phrase is a number, not words: it counts `from` → `value` over `count` s from the first word's onset, `unit`
   *  (italic, small) fades in under it once it lands. Stays up across cuts; `at` moves it to clear space per shot. */
  stat?: StatSpec;
};

export type StatSpec = {
  /** As displayed: "$1.5", "$500,000", "2008", "13,492,401", "28 / 33". Digits count; everything else is kept. */
  value: string;
  /** Start of the count in the same format ("$0.8", "2004"); default 0 for money, no count for non-numeric values. */
  from?: string;
  unit?: string;
  /** Seconds the count runs (default 0.35, measured on edo's "$1.5 billion"). */
  count?: number;
  /** Positions (0..1 centre of the number), the latest whose `t` (absolute seconds) has passed wins; default centre. */
  at?: {t?: number; x: number; y: number}[];
  /** Land from 1.35× in 4 frames with one decaying shake (instead of fading up). */
  slam?: boolean;
  /** Font size in px at 1080 tall (default 170). */
  size?: number;
  /** Number colour (packs other than edo; e.g. green money). */
  color?: TextColor;
};

export type Media = {
  src: string;
  /** Seconds into the source clip where this use starts. */
  trim?: number;
  /** object-position in percent [x, y]; keeps faces in frame when cropping. */
  focus?: [number, number];
  fit?: 'cover' | 'contain';
  /** Source audio volume (0 = muted, the default). Use 1 for source-audio inserts. */
  volume?: number;
  /** Playback rate for footage (e.g. 0.8 for slow-mo). */
  rate?: number;
  /** The clip has an alpha channel (WebM VP9 alpha / ProRes 4444). */
  alpha?: boolean;
  /** Alpha clip/PNG of just the subject, aligned frame-for-frame with `src` (tools/matte.py). Enables `phrase.behind`. */
  matte?: string;
};

/** Camera move across the shot: scale and translate (percent of frame). */
export type Camera = {
  scale?: [number, number];
  x?: [number, number];
  y?: [number, number];
  /** Step-zoom: cut the same take into progressively tighter crops. `at` = seconds after the shot starts. */
  steps?: {at: number; scale: number; x?: number; y?: number}[];
  /** Ease of the scale/x/y move: snap = crash zoom, inOut = smooth dolly (default linear). */
  ease?: 'linear' | 'out' | 'in' | 'inOut' | 'snap';
  /** Seconds the move takes (default: the whole shot); it holds after. */
  over?: number;
  /** Camera shakes on hits: at = seconds after the shot starts, amp px (default 18), dur s (default 0.24). */
  shake?: {at: number; amp?: number; dur?: number}[];
  /** Slide the crop window across a picture wider than the frame (16:9 in 9:16): object-position x from → to, 0–100 %. */
  pan?: [number, number];
};

export type Transition =
  | 'cut'
  | 'flash'
  | 'glitch'
  | 'grid-blocks'
  | 'zoom-blur'
  | 'whip'
  | 'blur-in'
  | 'diagonal-wipe'
  | 'invert'
  | 'dissolve' // crossfade over `overlap` frames (shot starts early, under-laps the previous one)
  | 'push-through' // previous shot flies into `rect`, this shot grows out of it
  | 'shrink' // previous shot shrinks into `rect` over this one (pull-back / PIP); `rect.hold` keeps it there
  | 'light-leak'
  | 'pixelate'
  | 'scanline'
  | 'dip'; // the outgoing shot darkens ~40 % over its last 3 frames, then a hard cut (turns, bright→dark seams)

/** A rectangle in frame units: centre x,y and width w (0..1); h defaults to w (same aspect as the frame). */
export type Rect = {x: number; y: number; w: number; h?: number; radius?: number; hold?: boolean};

export type Look = {
  bw?: boolean;
  halftone?: boolean;
  /** Extra grain on top of the global finish (0..1). */
  grain?: number;
  /** Blur in px; [from, to] animates across the shot (rack focus). */
  blur?: number | [number, number];
  texture?: 'vhs' | 'crt' | 'interlace';
  /** Pixel block size in px (censor / "digital" look). */
  pixelate?: number;
  /** Brightness multiplier (0.6 = a darker plate so white type reads on it). */
  bright?: number;
};

export type PaperItem = {
  media: Media;
  /** Centre position 0..1 and width 0..1 of the frame. */
  x: number;
  y: number;
  w: number;
  rot?: number;
  /** print: the picture printed as a B&W halftone on creased paper (kit paper-creased; print-halftone-labels style). */
  frame?: 'none' | 'thin' | 'polaroid' | 'gold' | 'pin' | 'sticker' | 'card' | 'print';
  /** Width / height of the item's picture box (default 16 / 10). */
  aspect?: number;
  /** Crop inside the frame: scale/x/y of the picture (e.g. zoom onto a page's headline). */
  camera?: Camera;
  /** Seconds after shot start when the item pops in (default 0). */
  at?: number;
  /** 'slam': lands from 1.3x in 3 frames, no fade (a photo slapped onto the table); default soft pop. */
  enter?: 'pop' | 'slam';
  /** Drain to grey between these seconds after the shot starts. */
  grey?: [number, number];
};

/** Something layered over any shot: meme, sticker, app icon, 3D prop (alpha WebM), counter-free graphic. */
export type Overlay = {
  media: Media;
  x: number;
  y: number;
  w: number;
  rot?: number;
  /** Seconds after the shot starts. */
  at?: number;
  until?: number;
  anim?: 'pop' | 'rise' | 'spring' | 'drift' | 'none';
  outline?: 'thin' | 'sticker' | 'glow';
  shadow?: boolean;
  /** CSS blend with the shot under it: 'screen' drops a black background (glass, sparks, light leaks on black). */
  blend?: 'screen' | 'multiply' | 'overlay' | 'lighten';
};

/** Hand-drawn marks over a shot. rect = [left, top, width, height] in 0..1 of the frame. */
export type Annotation = {
  type: 'ellipse' | 'arrow' | 'underline' | 'box' | 'cross';
  rect: [number, number, number, number];
  /** Seconds after the shot starts. */
  at?: number;
  color?: string;
  width?: number;
};

/**
 * Text riding on footage, in the video's one type system (Metromedia: Heros). x/y = anchor 0..1 of the frame.
 * name: a person/thing label that stamps on (1.5x -> 1 in 3 f) with a red underline drawing under it · label: the calm
 * version — fades and rises in over 8 f, the underline draws after it ·
 * pin: a dot that bursts a ring + an uppercase place label · quote: black text on a yellow highlighter that wipes in ·
 * count: a number racing `from` -> `to` over `dur` s, a small label under it · stamp: a red rubber stamp that slams
 * (2.1x -> 1 in 3 f, shakes) at a tilt · tape: a typewriter-tape (Dymo) label that types out over `dur` s
 * (embossed caps in the pack face), then presses down onto the page.
 */
export type Tag = {
  text: string;
  style: 'name' | 'label' | 'pin' | 'quote' | 'count' | 'stamp' | 'tape';
  /** tape: colour of the tape (default black; hot = the pack's one colour). */
  tape?: 'black' | 'white' | 'hot';
  x: number;
  y: number;
  /** Seconds after the shot starts. */
  at?: number;
  until?: number;
  /** Font size in px at 1080p. */
  size?: number;
  align?: 'left' | 'center' | 'right';
  /** count: from -> to over `dur` seconds, prefix/suffix around the number, `label` under it. */
  from?: number;
  to?: number;
  dur?: number;
  prefix?: string;
  suffix?: string;
  label?: string;
  rot?: number;
  /** Dark ink instead of white (on paper pages). */
  ink?: boolean;
};

export type CountValue = number | [number, number];

export type Card =
  | {type: 'receipt'; brand: string; amount: string; line?: string; highlight?: boolean}
  | {type: 'tweet'; name: string; handle: string; avatar?: string; text: string; stats?: string; highlight?: string}
  | {type: 'headline'; outlet: string; title: string; dek?: string; image?: string; highlight?: string}
  | {type: 'stat'; value: number; from?: number; prefix?: string; suffix?: string; label?: string; decimals?: number; color?: TextColor}
  | {
      type: 'screenshot';
      image: string;
      highlight?: [number, number, number, number];
      /** Slow scroll/zoom across the page: [x%, y%, scale] from → to. */
      pan?: {from: [number, number, number]; to: [number, number, number]};
      /**
       * Desktop glide (desktop-camera-glide style): the page fills the frame and one continuous camera eases (in-out)
       * through these keys, no cuts; x/y = page point at the frame centre in %, scale 1 = page width = frame width.
       * Sub-frame motion blur on the fast middle of each move.
       */
      glide?: {at: number; x: number; y: number; scale: number}[];
      /** Seconds after the shot starts when the highlight wipes across (6 frames); default ~0.5 s in. */
      highlightAt?: number;
      /** Highlighter colour: house yellow marker (default) or the pack's one colour. */
      highlightColor?: 'yellow' | 'hot';
    }
  | {type: 'ig-profile'; handle: string; name?: string; avatar?: string; posts: number; followers: CountValue; following: CountValue; bio?: string; verified?: boolean; private?: boolean}
  | {type: 'ig-post'; handle: string; avatar?: string; image: string; likes: CountValue; caption?: string; comments?: {user: string; text: string}[]}
  | {
      type: 'list';
      title?: string;
      rows: {avatar?: string; title: string; subtitle?: string; right?: string}[];
      /** Highlight a row at a time (seconds after the shot starts). */
      active?: {row: number; at: number}[];
      /** Scroll from row → row across the shot (inertial ease). */
      scroll?: [number, number];
      theme?: 'light' | 'dark';
    }
  | {type: 'app-store'; app: string; developer?: string; icon?: string; category?: string; rank?: CountValue; rating?: string}
  | {type: 'search'; engine?: string; query: string; results: {title: string; url: string; snippet: string}[]; highlight?: string}
  | {type: 'wiki'; title: string; text: string; highlight?: string}
  | {type: 'chart'; values: number[]; labels?: string[]; label?: string; unit?: string; color?: string; theme?: 'light' | 'dark'}
  | {type: 'code'; lines: string[]; title?: string; strikeAt?: number}
  /** Generic AI chat prompt box (no product's branding): placeholder, optional typed line, blinking caret. */
  | {type: 'chat'; placeholder?: string; typed?: string}
  // Full-frame explainer graphics (src/shots/Graphics.tsx). Times (`at`) are seconds after the shot starts.
  | {
      /** How it works / money flow / cap table / network: nodes pop in, arrows draw between them. */
      type: 'diagram';
      nodes: {id: string; label: string; sub?: string; image?: string; x: number; y: number; at?: number; accent?: boolean}[];
      edges?: {from: string; to: string; label?: string; at?: number}[];
      title?: string;
      /** Dots travel along drawn arrows (money / data moving). */
      flow?: boolean;
    }
  | {
      /**
       * Year roll on a ruler: the camera slides from year to year, digits roll, a label lands under each.
       * style 'axis' (axis-timeline): a thin time axis the camera travels along; each node scales up and lights in
       * pack.hot as it is reached, the year's digits roll per column and settle, one line lands under it, the item's
       * `image` sits behind at 30 % as the era picture, and `gap` ("12 years later") rides the axis during the travel.
       */
      type: 'timeline';
      items: {year: number | string; label?: string; image?: string; at?: number}[];
      style?: 'ruler' | 'axis';
      gap?: string;
    }
  | {
      /** Geography fly-in: world → focus (lon/lat/zoom), a highlighted country, pins and an optional route. */
      type: 'map';
      focus: {lon: number; lat: number; zoom?: number};
      from?: {lon: number; lat: number; zoom?: number};
      /** Country names as in Natural Earth (e.g. "India", "United States of America"). */
      highlight?: string[];
      pins?: {lon: number; lat: number; label?: string; at?: number}[];
      route?: [number, number][];
      label?: string;
    }
  | {
      /**
       * Trade flows: a payload ships out of `origin` along great-circle arcs (code snippets, or chips), drawn on in
       * turn. mode 'dim': the arcs start drawn and go dark one by one from `dimAt` (the trade drying up).
       */
      type: 'flows';
      focus: {lon: number; lat: number; zoom?: number};
      from?: {lon: number; lat: number; zoom?: number};
      origin: [number, number];
      /** name: a label stamped at the destination when the arc lands; label: which corner of the dot it sits on (default 'ne'). */
      routes: {to: [number, number]; at?: number; name?: string; label?: 'ne' | 'nw' | 'se' | 'sw'}[];
      payload: 'code' | 'chip';
      mode?: 'flow' | 'dim';
      dimAt?: number;
      /** Speed-up of every timing (Metromedia tempo ≈ 3: arcs fire in ~0.3 s). Default 1. */
      tempo?: number;
      /** Stop-motion: arcs switch off in single frames instead of fading (mode 'dim'), two frames apart or `n` frames. */
      stepped?: boolean | number;
      highlight?: string[];
      /** Code snippets carried along the arcs (payload 'code'), cycled. */
      snippets?: string[];
    }
  | {
      /**
       * "Capital returns to atoms": $/₹ glyphs spiral into a nucleus (coreAt), three orbits draw on, hard-tech
       * "electrons" (circular clips/stills) fly out of the core on the beats, a flash + shockwave + spin-up on the punch
       * word (hitAt), labels type on, a funding counter rolls, then the camera dives through one electron, which irises
       * open into its own full frame (continue that clip in the next shot for a seamless cut). Times are seconds from
       * the shot start.
       */
      type: 'atom';
      coreAt: number;
      hitAt: number;
      /** orbit 0..2 (0°, 60°, 120°); phase in turns (0..1); zoom = media scale inside the disc (default 0.42);
       *  look = the point of the full-frame media centred in the disc, in fractions (default [0.5, 0.5]). */
      electrons: {media: Media; label: string; at: number; orbit: number; phase?: number; zoom?: number; look?: [number, number]}[];
      labelsAt?: number;
      counter?: {at: number; from: number; to: number; prefix?: string; suffix?: string; label: string; notes?: [string, string]; delta?: string; dur?: number};
      dive?: {index: number; at: number; dur?: number};
      glyphs?: string[];
    }
  | {
      /** A vs B: two panels split by a diagonal, VS badge; at `winAt` the winner's side takes over. */
      type: 'versus';
      left: {label: string; media?: Media; value?: string};
      right: {label: string; media?: Media; value?: string};
      winner?: 'left' | 'right';
      winAt?: number;
    };

/** size = arrow height in px (default 54; the desktop glide uses an oversized ~90). */
export type Cursor = {path: {at: number; x: number; y: number}[]; clicks?: number[]; size?: number};

export type SpaceItem = {
  media?: Media;
  text?: string;
  /** World position in px (the camera looks at x,y). */
  x: number;
  y: number;
  z?: number;
  rotY?: number;
  /** Width in px. */
  w: number;
  label?: string;
};

/**
 * One element of a motion-graphics shot: a logo, a founder cut-out, big type or a shape. x/y = centre (or bottom
 * centre with anchor 'bottom') in 0..1 of the frame; w = width as a share of the frame width (text: font size).
 * Times are seconds after the shot starts.
 */
export type MoLayer = {
  type: 'img' | 'text' | 'disc' | 'ring' | 'bar';
  src?: string;
  text?: string;
  x: number;
  y: number;
  w: number;
  /** bar: height as a share of the frame height. */
  h?: number;
  anchor?: 'center' | 'bottom';
  at?: number;
  /** Hard off at this time. */
  until?: number;
  /** slam: 1.6× → 1 in 4 f + one decaying shake · pop: soft overshoot · rise/drop: springs in from below/above ·
   *  wipe: reveals left → right in 5 f · scale: grows from 0 (discs, rings) · fade · none. */
  enter?: 'slam' | 'pop' | 'rise' | 'drop' | 'wipe' | 'scale' | 'fade' | 'none';
  /** Snap to new values (eased in-out over `dur`, default 0.28 s). */
  moves?: {at: number; x?: number; y?: number; w?: number; rot?: number; opacity?: number; dur?: number}[];
  /** Slow scale across the layer's life [from, to]. */
  push?: [number, number];
  /** Kinetic echo: n copies stepping out by dx/dy (share of the frame) every `stagger` frames, behind the layer;
   *  both = copies on both sides. Text copies are outlined; images take `tint`. */
  echo?: {n: number; dx?: number; dy?: number; stagger?: number; opacity?: number; both?: boolean; tint?: string};
  /** Fill for text/disc/ring/bar: 'hot' (the pack's colour), 'white', 'black' or CSS. */
  color?: string;
  /** Recolour an image's pixels to one colour (a white logo, a black silhouette). */
  tint?: string;
  /** text: outlined letters, no fill. */
  stroke?: boolean;
  outline?: 'thin' | 'sticker' | 'glow';
  /** Hard offset shadow in this colour (sticker print look). */
  shadow?: string;
  rot?: number;
  opacity?: number;
  /** Random frames off between these times (signal dropping out). */
  flicker?: [number, number];
  upper?: boolean;
  /** ring: stroke as a share of the diameter (default 0.03). */
  thick?: number;
};

type ShotBase = {
  start: number;
  end: number;
  transition?: Transition;
  /** Frames the transition overlaps/animates (dissolve 8, push-through/shrink 10 by default). */
  overlap?: number;
  /** Target rectangle for push-through / shrink. */
  rect?: Rect;
  /**
   * Frames of head start for the shot's own animation, so its first frame is never empty (items mid-pop, not about
   * to appear). Default: 4 for paper/mosaic, 3 for split/card/tilt-wall/inset, 0 otherwise.
   */
  preroll?: number;
  /** Sub-frame motion blur inside moving transitions (default on; false to skip on a heavy shot). */
  motionBlur?: boolean;
  camera?: Camera;
  look?: Look;
  overlays?: Overlay[];
  annotations?: Annotation[];
  /** Text riding on the footage (name labels, pins, highlighted quotes, counters, stamps). */
  tags?: Tag[];
  /** Overlays, annotations and tags ride the shot's camera (labels stuck onto a page) instead of staying fixed to the frame. */
  stick?: boolean;
  /** Short note for humans: why this visual for these words (LITERAL / METAPHOR / POP-CULTURE / RECEIPT / EMOTION / BRIDGE). */
  logic?: string;
};

export type Shot = ShotBase &
  (
    | {kind: 'footage'; media: Media}
    | {kind: 'still'; media: Media}
    | {
        kind: 'cutout-swap';
        cutout: string;
        outline?: 'thin' | 'sticker' | 'glow';
        /** `at` = seconds after the shot starts. */
        backgrounds: {src: string; at: number}[];
        grid?: boolean;
        /** Seconds after the shot starts when the cut-out fades off its plate (bridge into the next shot). */
        fadeOutAt?: number;
      }
    | {kind: 'paper'; items: PaperItem[]; tone?: 'white' | 'grey' | 'black' | 'charcoal'}
    | {kind: 'mosaic'; tiles: Media[]; center: Media; cols?: number; rows?: number}
    | {kind: 'split'; layout: '1x2' | '2x2' | 'diag3'; panes: Media[]; badge?: string; gap?: number}
    | {kind: 'tilt-wall'; tiles: Media[]; landOn: number}
    | {kind: 'card'; card: Card; bg?: 'paper' | 'black' | 'media' | 'blue'; media?: Media; cursor?: Cursor}
    | {kind: 'color-block'; color: string; cutout?: string; logo?: string; floaters?: PaperItem[]}
    | {kind: 'burst'; items: Media[]}
    | {kind: 'slate'; bg: 'white' | 'black'}
    | {kind: 'logo'; logo: string; bg?: 'black' | 'white'}
    | {
        /** Motion graphic built from layers (logo slams, founder cut-out reveals) over a stock plate or a flat colour. */
        kind: 'mograph';
        layers: MoLayer[];
        bg?: Media;
        bgCamera?: Camera;
        bgLook?: Look;
        /** Flat colour when there is no plate (default near-black); 'hot' = the pack's colour. */
        color?: string;
      }
    | {kind: 'end-card'; logo: string; bg?: 'white' | 'black'}
    | {
        kind: 'inset';
        media: Media;
        /** 'black' | 'charcoal' | 'paper' | any CSS colour. */
        bg?: string;
        /** Card position/size over time (`at` = seconds after the shot starts); a staircase = several steps. */
        steps: {at: number; x: number; y: number; w: number}[];
        radius?: number;
      }
    | {
        kind: 'space';
        items: SpaceItem[];
        /** Camera keyframes (`at` = seconds after the shot starts). zoom 1 = items at true size. */
        keys: {at: number; x: number; y: number; z?: number; rotY?: number; zoom?: number}[];
        bg?: 'black' | 'paper' | string;
      }
    // Motion-style shots (templates/motion_styles.json; src/shots/Motion.tsx). Times are seconds after the shot starts.
    | {
        /**
         * archival-crt-film: real archival film playing on a glowing CRT in a dark room. The tube powers on, the camera
         * pushes in (≤ ×1.15), the film cuts hard between `reels`; black-and-white with warm lifted blacks, halation
         * and scan lines (kit: crt-mask, scanlines). Captions sit under the tube.
         */
        kind: 'crt';
        reels: {media: Media; at: number}[];
        /** Tube width as a share of the frame at the start and end of the push (default [0.78, 0.88]). */
        push?: [number, number];
        /** Power-on (a bright line opens into the picture) at this time; omit to start lit. */
        powerOn?: number;
        /** Keep the film's own colour instead of B&W with warm blacks. */
        color?: boolean;
        /** Warmth of the blacks, 0..1 (default 0.6). */
        warm?: number;
      }
    | {
        /**
         * street-poster-slam: a heavy line slams in on black (spring overshoot, smear, glyph scramble that snaps on
         * the hit, misregistration only on impact frames), a pack.hot strike crosses `strike.word`, the answer is
         * revealed through a mask cut from the line's own letters, and the strike slides down to underline it.
         */
        kind: 'slam';
        line: string;
        /** When the line slams in (default 0; land it on its VO word). */
        at?: number;
        strike?: {at: number; word?: string};
        answer?: {text: string; at: number; hot?: string; bg?: 'canvas' | 'hot' | 'black'};
      }
    | {
        /**
         * inside-the-period: side A fills the frame with its line in the pack face; the line's period opens like an
         * iris (eased by area) onto side B, whose line rolls in through one mask line inside it; at `floodAt` side B
         * takes the frame. Every morph glides `glide` s (default 0.8) on cubic-bezier(.45,0,.15,1).
         */
        kind: 'period';
        a: Media;
        b: Media;
        line: string;
        /** Onset of each word of `line` (default all at 0); the period appears with the last word. */
        words?: number[];
        bLine?: string;
        openAt: number;
        /** Iris radius once open, as a share of the frame height (default 0.3). */
        openTo?: number;
        floodAt?: number;
        glide?: number;
        /** Line centre height 0..1 (default 0.5). */
        y?: number;
      }
  );

export type MusicCue = {
  src: string;
  /** Bed level in dB relative to full scale of the file (e.g. -18). */
  db: number;
  /** Seconds into the music file to start from. */
  trim?: number;
  /** Timeline second where the music starts (default 0). */
  start?: number;
  /** Spans where the music is cut to silence (the "drop" under a key quote), then slams back. */
  drops?: {from: number; to: number}[];
  /** Relative level changes with 3-frame ramps: negative = duck under a quote, positive = swell. */
  ducks?: {from: number; to: number; db: number}[];
  /**
   * Duck under the voice, keyed from `storyboard.words` (VO + insert words): `db` (e.g. −5) while words play, reached
   * `attack` s before a word starts and released over `release` s after it ends, so the bed breathes between sentences.
   */
  voiceDuck?: {db: number; attack?: number; release?: number};
  fadeIn?: number;
  fadeOut?: {from: number; to: number};
};

/** `trim` (s into the file) and `dur` (s) cut a bed-type effect (typing, crowd, room tone) to a shot; it fades out over 3 f. */
export type Sfx = {src: string; at: number; db?: number; trim?: number; dur?: number};

/**
 * A line of real audio from a clip (film, news, interview) placed between VO lines. `pre` (J-cut) starts the clip's
 * own sound that many seconds early, under the VO tail, rising from `preDb`; `post` (L-cut) lets it tail out under the
 * next VO line. Both need source audio outside [trim, trim + duration].
 */
export type SourceInsert = {src: string; at: number; trim: number; duration: number; db?: number; pre?: number; post?: number; preDb?: number};

export type FontPreset = 'helvetica' | 'sf' | 'xr' | 'edo';

export type Storyboard = {
  title: string;
  fps: number;
  width: number;
  height: number;
  /** Total length in seconds (VO + tail). */
  duration: number;
  voice: string;
  words: Word[];
  phrases: Phrase[];
  shots: Shot[];
  music?: MusicCue;
  sfx?: Sfx[];
  inserts?: SourceInsert[];
  fontPreset?: FontPreset;
  /** Style pack id (src/style/packs.ts): 'metromedia' (default), 'xr' (the user's XR reel look) or 'edo' (@edo.growth 4:3 case file). */
  style?: string;
  /** grainPages: grain on graphic pages too (cards, paper, slates) — the Metromedia reference has fine grain on everything. */
  finish?: {grain?: number; vignette?: number; saturation?: number; lift?: number; grainPages?: number;
    /** Grade brightness (default 1.02) and the white clamp in 0–255 (default 238). */
    gain?: number; ceiling?: number;
    /** Full-frame 6 px screen-door grid + black floor / white cap over everything incl. captions (1 = reference strength). */
    screen?: number};
  /** Caption easing: frames for each word to ease in (default 3), frames to fade a phrase out before a pause (default 0),
   *  drift in px/frame (default 0.6; 0 = steady), blur = words resolve from a blur (default true), shadow = soft drop
   *  shadow (default true; false = Metromedia-clean, readability from size, placement, chrome / rgb-split / highlighter). */
  captionEase?: {enter?: number; exit?: number; drift?: number; blur?: boolean; shadow?: boolean; reflow?: boolean};
};
