import {createContext, useContext} from 'react';
import {staticFile} from 'remotion';

// The project's copy of the motion kit (engine/kit → public/projects/<slug>/kit via tools/motion-kit.mjs use). Shots
// that need a kit texture or overlay ask for it by its kit path ('overlays/crt-mask.png'); the Reel knows the slug.
export const KitContext = createContext<string>('kit');
export const useKit = () => {
  const dir = useContext(KitContext);
  return (file: string) => staticFile(`${dir}/${file}`);
};
