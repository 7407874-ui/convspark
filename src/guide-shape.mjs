export function p(text) { return { type: "p", text }; }
export function h2(text) { return { type: "h2", text }; }
export function ul(items) { return { type: "ul", items }; }
export function table(caption, headers, rows) { return { type: "table", caption, headers, rows }; }
export function doc(slug, title, description, blocks) {
  return { slug, title, description, blocks };
}
