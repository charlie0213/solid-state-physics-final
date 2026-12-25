/** Lecture source as plain words, for search and snippets. */
export function stripMarkup(text) {
  return String(text || '')
    .replace(/\$\$[\s\S]+?\$\$/g, ' [公式] ')
    .replace(/\$([^$\n]+?)\$/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
