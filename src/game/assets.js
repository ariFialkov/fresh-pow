// Where the binary models live, and under what file extension.
//
// The models are glTF binaries (meshopt-compressed, with their textures
// packed in). GLTFLoader identifies them by the magic bytes at the start of
// the file, not by the name, so the extension is free to be whatever the
// host that serves them will accept. Rollerz's uploader (`rollerz push`)
// refuses .glb and .fbx but takes .bin, so builds ship them as .bin:
//
//   npm run build                      -> dist/models/props.bin
//   VITE_MODEL_EXT=glb npm run build   -> dist/models/props.glb
//
// The extension is decided once, in vite.config.js, which renames the
// emitted files and hands the same value in here as __MODEL_EXT__ — so the
// names the game asks for and the files on disk cannot drift apart. The
// contents are glTF either way; this is not a format conversion.
export const MODEL_EXT = __MODEL_EXT__;

/** Absolute-free URL for one model, e.g. modelURL('props') -> 'models/props.bin' */
export const modelURL = (name) => `models/${name}.${MODEL_EXT}`;
