import katex from 'katex';

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Turns plain text containing $inline$ and $$display$$ LaTeX into HTML.
// Used for text in src/data/site.ts (the .mdx posts handle math on their own).
export function withMath(text: string): string {
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let out = '';
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    out += esc(text.slice(last, m.index));
    const display = m[1] !== undefined;
    const tex = (display ? m[1] : m[2]).trim();
    out += katex.renderToString(tex, { displayMode: display, throwOnError: false });
    last = m.index + m[0].length;
  }
  out += esc(text.slice(last));
  return out;
}
