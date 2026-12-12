// The one spelling of a path a document writes (master-document.md §Path resolution, "One
// spelling"; #620, #630).
//
// A path is composed once, where it is written: the including file's folder joined to the written
// path, with `.` and empty segments dropped and each `..` resolved against the segment before it.
// The result is the file's one name, relative to the master's folder, and every surface uses that
// name and no other — to read the file, to fetch it, to copy it into a live folder, and to
// recognize an include cycle. Kept as written: a `..` with nothing before it, a path starting with
// `/`, and a URL (whether a document may name a file outside its own folder is #625's question).
//
// POSIX-style, no `node:path` — this module runs in the browser too.

const KEPT_AS_WRITTEN = /^(?:\/|[a-z][a-z0-9+.-]*:)/i;

/**
 * Join a folder (master-relative, '' for the master's own folder) and a path written there, in the
 * one spelling. A path starting with `/` or a URL scheme passes through unchanged; '' stays ''.
 * @param {string} dir - the folder the path is written in.
 * @param {string} src - the path as written.
 * @returns {string}
 */
export function joinPath(dir, src) {
  if (!src || KEPT_AS_WRITTEN.test(src)) return src;
  // A file that was itself named by a URL or a `/` path keeps the plain join beneath it: its
  // folder is not a master-relative name, so it is not respelled (`https://` keeps its `//`).
  if (KEPT_AS_WRITTEN.test(dir)) return `${dir}/${src}`;
  const parts = [];
  for (const part of (dir ? `${dir}/${src}` : src).split('/')) {
    if (part === '' || part === '.') continue;
    if (part === '..' && parts.length > 0 && parts[parts.length - 1] !== '..') parts.pop();
    else parts.push(part);
  }
  return parts.join('/');
}

/**
 * The folder of a master-relative file path ('' for a file in the master's own folder).
 * @param {string} file
 * @returns {string}
 */
export function dirOf(file) {
  const slash = file.lastIndexOf('/');
  return slash >= 0 ? file.slice(0, slash) : '';
}

/**
 * A path written in the file at `baseSrc` (master-relative; '' for the master itself), in the one
 * spelling — the including-file rule, applied at every depth.
 * @param {string} baseSrc - the including file's own one-spelling name.
 * @param {string} src - the path as written there.
 * @returns {string}
 */
export function composeRel(baseSrc, src) {
  return joinPath(dirOf(baseSrc), src);
}
