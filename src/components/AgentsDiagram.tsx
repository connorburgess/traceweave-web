import fs from "node:fs";
import path from "node:path";

/**
 * Scope every selector inside an inline SVG's `<style>` block under `scopePrefix`
 * (including rules nested inside `@media` blocks) so desktop and mobile inline
 * SVGs never override each other or leak `.card` / `svg` rules into page styles.
 */
function scopeCssText(css: string, scopePrefix: string): string {
  let out = "";
  let i = 0;
  const n = css.length;

  while (i < n) {
    // Preserve whitespace and comments verbatim
    if (/\s/.test(css[i])) {
      out += css[i++];
      continue;
    }
    if (css[i] === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) {
        out += css.slice(i);
        break;
      }
      out += css.slice(i, end + 2);
      i = end + 2;
      continue;
    }

    const braceIdx = css.indexOf("{", i);
    if (braceIdx === -1) {
      out += css.slice(i);
      break;
    }
    const prelude = css.slice(i, braceIdx).trim();

    // Find matching closing brace
    let depth = 1;
    let j = braceIdx + 1;
    while (j < n && depth > 0) {
      if (css[j] === "{") depth += 1;
      else if (css[j] === "}") depth -= 1;
      j += 1;
    }
    const inner = css.slice(braceIdx + 1, j - 1);

    if (prelude.startsWith("@media") || prelude.startsWith("@supports")) {
      out += `${prelude} {${scopeCssText(inner, scopePrefix)}}`;
    } else if (prelude.startsWith("@")) {
      out += `${prelude} {${inner}}`;
    } else {
      const scopedSelectors = prelude
        .split(",")
        .map((rawSel) => {
          const sel = rawSel.trim();
          if (!sel) return sel;
          if (sel === "svg") return `${scopePrefix} svg`;
          return `${scopePrefix} ${sel}`;
        })
        .join(", ");
      out += `${scopedSelectors} {${inner}}`;
    }
    i = j;
  }
  return out;
}

function loadScopedInlineSvg(filename: string, scopePrefix: string): string {
  const fullPath = path.join(process.cwd(), "src", "assets", "diagrams", filename);
  const raw = fs
    .readFileSync(fullPath, "utf8")
    .replace(/^\s*<\?xml[^>]*\?>\s*/i, "")
    .trim();
  return raw.replace(
    /<style>([\s\S]*?)<\/style>/gi,
    (_, cssBody: string) => `<style>${scopeCssText(cssBody, scopePrefix)}</style>`
  );
}

const DESKTOP_SVG = loadScopedInlineSvg(
  "for-agents-architecture-desktop.svg",
  ".agents-diagram-desktop"
);
const MOBILE_SVG = loadScopedInlineSvg(
  "for-agents-architecture-mobile.svg",
  ".agents-diagram-mobile"
);

export function AgentsDiagram() {
  return (
    <figure className="diagram-frame agents-diagram-figure">
      <div
        className="agents-diagram-desktop"
        dangerouslySetInnerHTML={{ __html: DESKTOP_SVG }}
      />
      <div
        className="agents-diagram-mobile"
        dangerouslySetInnerHTML={{ __html: MOBILE_SVG }}
      />
      <figcaption className="diagram-caption">
        Traceweave local A2A adapter trust boundary: authorized agents send opaque references into
        the owner-controlled local environment; private signing keys, selected artifact bytes, and
        nonces never leave local custody.
      </figcaption>
    </figure>
  );
}
