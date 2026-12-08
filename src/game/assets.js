// Where the binary models live, and under what file extension.
//
// The models are glTF binaries (meshopt-compressed, with their textures
// packed in). GLTFLoader identifies them by the magic bytes at the start of
// the file, not by the name, so the extension is free to be whatever the
// host that serves them will accept. The platform the game is uploaded to
// rejects `.glb`, so builds ship them as `.fbx` by default:
//
//   npm run build                      -> dist/models/props.fbx
//   VITE_MODEL_EXT=glb npm run build   -> dist/models/props.glb
//
// The extension is decided once, in vite.config.js, which renames the
// emitted files and hands the same value in here as __MODEL_EXT__ — so the
// names the game asks for and the files on disk cannot drift apart. The
// contents are glTF either way; this is not a format conversion.
export const MODEL_EXT = __MODEL_EXT__;

/** Absolute-free URL for one model, e.g. modelURL('props') -> 'models/props.fbx' */
export const modelURL = (name) => `models/${name}.${MODEL_EXT}`;
