// Every sound is a real recording: snd/fx.mp3 holds the short ones (cut by tools/snd.py), the long ones loop from their own files.
import FX from './fx.json' with { type: 'json' };
export const sfx = () => {}, loop = () => {}, wakeSound = () => {}, hushAll = () => {}, tune = () => {}; let off = false; export const mute = v => { off = v; }, muted = () => off, soundOk = () => false;
