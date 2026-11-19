// Motion pack "editorial": the AGI money reel's layout grammar and kinetic timing, dressed by a THEME.
// The active theme is the one line below. build_kino.mjs rewrites it from 06-cut/kino.json "theme":
//   humbl (DEFAULT, the HUMBL "Liquid Chrome" design system) | agi (the AGI reel's own look, reference).
// Components import tokens only from this file, so a theme is a swap of one file (theme.<name>.ts, same exports).
export * from "./theme.humbl.ts";
