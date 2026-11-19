import {continueRender, delayRender, staticFile} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadInstrumentSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadUnbounded} from '@remotion/google-fonts/Unbounded';
import type {FontPreset, FontRole} from './types';

// Caption sans presets. The house uses Helvetica Neue Bold (most reels) and SF Pro Medium (some).
// TeX Gyre Heros is the free Helvetica stand-in; Inter 600 stands in for SF Pro.
// 'display' is the brand display face (wide heavy caps); BRAND.md can swap it.
// Akira Expanded Super Bold is the user's own font (Adobe "User Owned Fonts"), the XR reel's face; Unbounded 900 is the
// free stand-in when the file is absent.
const faces = [
  new FontFace('Heros', `url(${staticFile('fonts/texgyreheros-bold.otf')}) format('opentype')`, {weight: '700'}),
  new FontFace('Heros', `url(${staticFile('fonts/texgyreheros-regular.otf')}) format('opentype')`, {weight: '400'}),
  new FontFace('Akira', `url(${staticFile('fonts/akira-expanded.otf')}) format('opentype')`, {weight: '900'}),
];
const handle = delayRender('Loading caption fonts');
/** Resolves once the local faces are in document.fonts (shots that measure text wait for it: src/shots/Motion.tsx). */
export const fontsReady: Promise<void> = Promise.all(faces.map((f) => f.load().catch((err) => (console.error(err), null))))
  .then((loaded) => {
    for (const f of loaded) if (f) (document.fonts as unknown as {add: (f: FontFace) => void}).add(f);
    continueRender(handle);
  });

const anton = loadAnton();
const serif = loadInstrumentSerif('italic');
const inter = loadInter('normal', {weights: ['400', '500', '600'], subsets: ['latin']});
const display = loadUnbounded('normal', {weights: ['800', '900']});

/** Font stacks by name, for style packs (src/style/packs.ts). */
export const FAMILY = {
  heros: 'Heros, "Helvetica Neue", Helvetica, Arial, sans-serif',
  anton: anton.fontFamily,
  inter: inter.fontFamily,
  serif: serif.fontFamily,
  akira: `Akira, ${display.fontFamily}, sans-serif`,
};

// edo (@edo.growth, study/edo): small captions in SF Pro Text Medium (Inter 500), every big thing — numbers, years,
// titles, "said no" — in Helvetica Neue Regular (Heros 400). No serif, no condensed: those roles fall back to the pair.
export const isBig = (size?: string) => size === 'L' || size === 'XL' || size === 'XXL';

export const fontFamily = (role: FontRole, preset: FontPreset = 'helvetica', size?: string): string => {
  // XR has one face: Akira for every role (its contrast comes from size and colour, not from a serif).
  if (preset === 'xr') return FAMILY.akira;
  if (preset === 'edo') return isBig(size) || role === 'display' || role === 'condensed' ? FAMILY.heros : inter.fontFamily;
  if (role === 'condensed') return anton.fontFamily;
  if (role === 'serif') return serif.fontFamily;
  if (role === 'display') return display.fontFamily; // Akira only ever appears through the XR preset
  if (preset === 'sf') return inter.fontFamily;
  return FAMILY.heros;
};

export const fontWeight = (role: FontRole, preset: FontPreset = 'helvetica', size?: string): number => {
  if (preset === 'edo') return isBig(size) || role === 'display' || role === 'condensed' ? 400 : 500;
  if (preset === 'xr' || role === 'display') return 900;
  if (role === 'serif') return 400;
  if (role === 'condensed') return 400;
  return preset === 'sf' ? 600 : 700;
};
