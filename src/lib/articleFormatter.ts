/**
 * NKB Regovanta - Article HTML Formatter & Sanitizer
 *
 * Cleans messy content pasted from Google Docs, Microsoft Word, Tailwind/web clipboards, and foreign WYSIWYG editors.
 * Enforces authentic NKB Regovanta typography and layout integrity:
 * 1. Strips harmful whitespace, font, color, text-align, align="...", and Tailwind `--tw-*` CSS variable bloat.
 * 2. Converts bold <span> elements to semantic <strong> and body <h1> tags to <h2> (single-H1 SEO hierarchy).
 * 3. Unwraps empty spans, redundant Google Docs wrappers, and single <p> wrappers inside <li>.
 * 4. Cleans and beautifies tables without corrupting surrounding <div> balance when Google Docs wraps tables in <div align="center">.
 * 5. Repairs legacy orphan wrapper <div> tags left before `.table-wrapper` containers and guarantees balanced <div> nesting.
 */

export interface AutoFormatResult {
  cleaned: string;
  changesCount: number;
}

const ALWAYS_STRIP_CSS_PROPS = new Set([
  "white-space",
  "font-family",
  "font-size",
  "font-variant",
  "font-variant-ligatures",
  "font-variant-caps",
  "font-variant-numeric",
  "font-variant-east-asian",
  "font-variant-alternates",
  "font-variant-position",
  "font-variant-emoji",
  "font-feature-settings",
  "font-variation-settings",
  "line-height",
  "letter-spacing",
  "text-align",
  "text-indent",
  "text-decoration",
  "text-decoration-line",
  "text-decoration-color",
  "text-decoration-style",
  "text-decoration-thickness",
  "text-decoration-skip-ink",
  "-webkit-text-decoration-skip",
  "vertical-align",
  "list-style",
  "list-style-type",
  "border-width",
  "border-style",
  "border-color",
  "border-spacing",
  "orphans",
  "widows",
]);

const NON_CALLOUT_STRIP_CSS_PROPS = new Set([
  "color",
  "background",
  "background-color",
  "background-image",
  "background-position",
  "background-position-x",
  "background-position-y",
  "background-size",
  "background-repeat",
  "background-attachment",
  "background-origin",
  "background-clip",
  "margin",
  "margin-top",
  "margin-bottom",
  "margin-left",
  "margin-right",
  "margin-inline",
  "margin-inline-start",
  "margin-inline-end",
  "margin-block",
  "margin-block-start",
  "margin-block-end",
  "padding",
  "padding-top",
  "padding-bottom",
  "padding-left",
  "padding-right",
  "padding-inline",
  "padding-inline-start",
  "padding-inline-end",
  "padding-block",
  "padding-block-start",
  "padding-block-end",
]);

/**
 * Splits a CSS inline style string on declaration semicolons without breaking
 * inside HTML entities (e.g. `&quot;`), quoted strings, or `url(...)` values.
 */
function splitCssDeclarations(styleStr: string): string[] {
  const parts: string[] = [];
  let current = "";
  let inSingle = false;
  let inDouble = false;
  let parenDepth = 0;

  for (let i = 0; i < styleStr.length; i++) {
    const ch = styleStr[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      current += ch;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      current += ch;
      continue;
    }
    if (!inSingle && !inDouble) {
      if (ch === "(") parenDepth++;
      else if (ch === ")" && parenDepth > 0) parenDepth--;
    }

    if (ch === ";" && !inSingle && !inDouble && parenDepth === 0) {
      // Do not split on HTML character entity semicolons like &quot; or &#39;
      if (/&(?:#[0-9]+|#x[0-9a-f]+|[a-z][a-z0-9]+)$/i.test(current)) {
        current += ch;
        continue;
      }
      if (current.trim()) parts.push(current.trim());
      current = "";
      continue;
    }

    current += ch;
  }

  if (current.trim()) parts.push(current.trim());
  return parts;
}

/**
 * Ensures <div> / </div> nesting is strictly balanced so malformed article HTML
 * never leaks out of `.dynamic-article-prose` into surrounding layout grids.
 */
function balanceDivTags(html: string): { html: string; edits: number } {
  const tokenRegex = /<\/?div\b[^>]*>/gi;
  let depth = 0;
  let lastIdx = 0;
  let out = "";
  let edits = 0;
  let m: RegExpExecArray | null;

  while ((m = tokenRegex.exec(html)) !== null) {
    out += html.slice(lastIdx, m.index);
    const tag = m[0];
    if (tag.startsWith("</")) {
      if (depth > 0) {
        depth--;
        out += tag;
      } else {
        // Drop unmatched surplus </div>
        edits++;
      }
    } else {
      depth++;
      out += tag;
    }
    lastIdx = tokenRegex.lastIndex;
  }

  out += html.slice(lastIdx);
  if (depth > 0) {
    out += "</div>".repeat(depth);
    edits += depth;
  }

  return { html: out, edits };
}

/**
 * DEV-07: real H2/H3 headings.
 * Section titles are often pasted as a bold-only paragraph (<p><strong>Title</strong></p>). Promote those to
 * headings, and repair the hierarchy when a post uses <h3> with no <h2>. Tables and lists are left untouched.
 */
function promoteSectionHeadings(html: string): { html: string; edits: number } {
  let edits = 0;
  const masked: string[] = [];
  const MASK = "@@MASK";
  // Mask innermost blocks iteratively so nested lists/tables/blockquotes are preserved completely.
  let work = html;
  const innerBlockRe = /<(table|ul|ol|blockquote)\b(?:(?!<\1\b)[\s\S])*?<\/\1>/gi;
  for (let pass = 0; pass < 20; pass++) {
    let changed = false;
    work = work.replace(innerBlockRe, (block) => {
      changed = true;
      masked.push(block);
      return `${MASK}${masked.length - 1}@@`;
    });
    if (!changed) break;
  }

  const boldOnly = /<p[^>]*>\s*<(strong|b)>\s*([^<]{3,110}?)\s*<\/\1>\s*<\/p>/gi;
  const isHeadingText = (text: string) => !/[.:,;!]$/.test(text.trim());

  const hasH2 = /<h2\b/i.test(work);
  const hasH3 = /<h3\b/i.test(work);

  // <h3> used as the top-level section heading with no <h2> anywhere: shift it up one level.
  if (!hasH2 && hasH3) {
    work = work.replace(/<h3\b([^>]*)>([\s\S]*?)<\/h3>/gi, (_m, attrs, inner) => {
      edits++;
      return `<h2${attrs}>${inner}</h2>`;
    });
  }

  // Bold-only paragraphs become sub-headings (<h3>) under existing sections, or top-level (<h2>) if none exist.
  const level = hasH2 || hasH3 ? "h3" : "h2";
  work = work.replace(boldOnly, (match, _tag, text) => {
    if (!isHeadingText(text)) return match;
    edits++;
    return `<${level}>${text}</${level}>`;
  });

  // Restore outermost masks first in a bounded loop until all nested placeholders are expanded.
  const maskTokenRe = /@@MASK(\d+)@@/g;
  for (let pass = 0; pass <= masked.length; pass++) {
    if (!maskTokenRe.test(work)) break;
    maskTokenRe.lastIndex = 0;
    work = work.replace(maskTokenRe, (_m, i) => masked[Number(i)] ?? "");
  }
  return { html: work, edits };
}

export function autoFormatArticleHtml(rawHtml: string): AutoFormatResult {
  if (!rawHtml) return { cleaned: "", changesCount: 0 };
  let changesCount = 0;

  let cleaned = rawHtml;

  // 1. Strip comments, doctypes, head, style, script, meta, and foreign attributes
  cleaned = cleaned
    .replace(/<!--[\s\S]*?-->/g, () => { changesCount++; return ""; })
    .replace(/<!doctype[^>]*>/gi, () => { changesCount++; return ""; })
    .replace(/<head[\s\S]*?<\/head>/gi, () => { changesCount++; return ""; })
    .replace(/<style[\s\S]*?<\/style>/gi, () => { changesCount++; return ""; })
    .replace(/<script[\s\S]*?<\/script>/gi, () => { changesCount++; return ""; })
    .replace(/<meta[^>]*>/gi, () => { changesCount++; return ""; })
    .replace(/<link[^>]*>/gi, () => { changesCount++; return ""; })
    .replace(/<\/?center[^>]*>/gi, () => { changesCount++; return ""; })
    .replace(/<h[1-6][^>]*>\s*(?:undefined|&nbsp;|\s)*<\/h[1-6]>/gi, () => { changesCount++; return ""; })
    .replace(/\s+(?:dir|align|role|aria-level)=["'][^"']*["']/gi, () => { changesCount++; return ""; });

  // 2. Extract main/body if whole HTML document was pasted
  const mainMatch = cleaned.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (mainMatch && mainMatch[1]) {
    cleaned = mainMatch[1];
    changesCount++;
  } else {
    const bodyMatch = cleaned.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch && bodyMatch[1]) {
      cleaned = bodyMatch[1];
      changesCount++;
    }
  }

  cleaned = cleaned.replace(/<\/?(?:html|body|main)[^>]*>/gi, () => {
    changesCount++;
    return "";
  }).trim();

  // 3. Convert body <h1> to <h2> to protect page-level canonical single-H1 hierarchy
  cleaned = cleaned.replace(/<h1([^>]*)>([\s\S]*?)<\/h1>/gi, (match, attrs, content) => {
    changesCount++;
    return `<h2${attrs}>${content}</h2>`;
  });

  // 4. Convert bold <span> tags to semantic <strong> bottom-up before style stripping
  for (let i = 0; i < 6; i++) {
    const prev = cleaned;
    cleaned = cleaned.replace(
      /<span\b([^>]*\bstyle=["'][^"']*font-weight\s*:\s*(?:600|700|800|900|bold)[^"']*["'][^>]*)>((?:(?!<\/?span\b)[\s\S])*?)<\/span>/gi,
      (m, attrs, content) => {
        changesCount++;
        return `<strong>${content}</strong>`;
      }
    );
    if (cleaned === prev) break;
  }

  // 5. Strip harmful inline styles (Word, Google Docs, Tailwind CSS custom variable bloat, alignment)
  cleaned = cleaned.replace(/\s*style=(["'])([\s\S]*?)\1/gi, (match, quote, styleStr) => {
    const isCalloutBox = /\bborder-left\s*:/i.test(styleStr);
    const declarations = splitCssDeclarations(styleStr);
    const kept: string[] = [];

    for (const decl of declarations) {
      const colonIdx = decl.indexOf(":");
      if (colonIdx <= 0) {
        changesCount++;
        continue;
      }
      const prop = decl.slice(0, colonIdx).trim().toLowerCase();
      const val = decl.slice(colonIdx + 1).trim();

      if (
        !prop ||
        prop.startsWith("--") ||
        ALWAYS_STRIP_CSS_PROPS.has(prop) ||
        (!isCalloutBox && NON_CALLOUT_STRIP_CSS_PROPS.has(prop)) ||
        (prop === "font-weight" && /^(?:400|normal|inherit|initial)$/i.test(val))
      ) {
        changesCount++;
        continue;
      }

      kept.push(`${prop}: ${val}`);
    }

    if (kept.length === 0) {
      return "";
    }

    const rebuilt = kept.join("; ");
    if (rebuilt === styleStr.trim()) {
      return match;
    }
    return ` style=${quote}${rebuilt}${quote}`;
  });

  // 6. Clean table formatting: strip fixed colgroup pixel widths, legacy attributes, and inline styles
  cleaned = cleaned.replace(/<colgroup[\s\S]*?<\/colgroup>/gi, () => {
    changesCount++;
    return "";
  });

  cleaned = cleaned.replace(/<(table|thead|tbody|tr|th|td)(\s[^>]*)?>/gi, (match, tag, attrs = "") => {
    const cleanedAttrs = attrs
      .replace(/\s*(?:style|width|height|bgcolor|color|cellspacing|cellpadding|border|valign)=(["'])[\s\S]*?\1/gi, () => {
        changesCount++;
        return "";
      });
    return `<${tag}${cleanedAttrs}>`;
  });

  // Convert first row <td> with bold headers into semantic <thead><tr><th> (if <thead> not already present)
  cleaned = cleaned.replace(
    /<table([^>]*)>\s*(?:<tbody>)?\s*<tr>((?:\s*<td>\s*(?:<p[^>]*>)?\s*<strong>[\s\S]*?<\/strong>\s*(?:<\/p[^>]*>)?\s*<\/td>\s*)+)<\/tr>/gi,
    (match, tableAttrs, rowContent) => {
      if (/<thead\b/i.test(match)) return match;
      changesCount++;
      const thContent = rowContent.replace(
        /<td([^>]*)>\s*(?:<p[^>]*>)?\s*(?:<strong>)?([\s\S]*?)(?:<\/strong>)?\s*(?:<\/p[^>]*>)?\s*<\/td>/gi,
        "<th$1>$2</th>"
      );
      return `<table${tableAttrs}><thead><tr>${thContent}</tr></thead><tbody>`;
    }
  );

  // Unwrap paragraphs and spans inside table headers <th> to prevent dark text or sizing issues
  cleaned = cleaned.replace(/<th([^>]*)>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<\/th>/gi, (m, attrs, content) => {
    changesCount++;
    return `<th${attrs}>${content}</th>`;
  });
  cleaned = cleaned.replace(/<th([^>]*)>\s*<span[^>]*>([\s\S]*?)<\/span>\s*<\/th>/gi, (m, attrs, content) => {
    changesCount++;
    return `<th${attrs}>${content}</th>`;
  });

  // 7. Unwrap Google Docs plain <div> wrappers directly enclosing a single <table> before wrapping
  cleaned = cleaned.replace(/<div(?:\s+class=["']table-responsive[^"']*["'])?\s*>\s*(<table\b[\s\S]*?<\/table>)\s*<\/div>/gi, (match, tableHtml) => {
    if (/<div\b/i.test(tableHtml)) return match;
    changesCount++;
    return tableHtml;
  });

  // Wrap bare <table> elements without touching unrelated closing </div> tags
  cleaned = cleaned.replace(
    /(<div[^>]*class=["'][^"']*(?:table-wrapper|overflow-x-auto)[^"']*["'][^>]*>\s*<table\b[\s\S]*?<\/table>\s*<\/div>)|(<table\b([^>]*)>([\s\S]*?)<\/table>)/gi,
    (match, alreadyWrapped, _bareTable, tableAttrs = "", tableInner = "") => {
      if (alreadyWrapped) {
        return alreadyWrapped;
      }
      changesCount++;
      return `<div class="table-wrapper my-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs"><table${tableAttrs}>${tableInner}</table></div>`;
    }
  );

  // Clean up redundant or unclosed wrapper <div> / <div class="table-responsive..."> directly preceding <div class="table-wrapper|overflow-x-auto...">
  cleaned = cleaned.replace(
    /<div(?:\s+class=["']table-responsive[^"']*["'])?\s*>\s*(<div[^>]*class=["'][^"']*(?:table-wrapper|overflow-x-auto)[^"']*["'][^>]*>\s*<table\b[\s\S]*?<\/table>\s*<\/div>)\s*<\/div>/gi,
    (match, innerWrapper) => {
      changesCount++;
      return innerWrapper;
    }
  );
  cleaned = cleaned.replace(
    /(?:<div(?:\s+class=["']table-responsive[^"']*["'])?\s*>\s*)(?=<div[^>]*class=["'][^"']*(?:table-wrapper|overflow-x-auto)[^"']*["'][^>]*>\s*<table\b)/gi,
    () => {
      changesCount++;
      return "";
    }
  );

  // 8. Strip Google Docs wrappers & empty spans bottom-up
  cleaned = cleaned.replace(/<span\s+id=["']docs-internal-guid-[^"']*["']>([\s\S]*?)<\/span>/gi, (m, c) => {
    changesCount++;
    return c;
  });

  for (let i = 0; i < 6; i++) {
    const prev = cleaned;
    cleaned = cleaned.replace(/<span(?:\s+style=["']\s*["'])?\s*>((?:(?!<\/?span\b)[\s\S])*?)<\/span>/gi, (m, c) => {
      changesCount++;
      return c;
    });
    if (cleaned === prev) break;
  }

  // Unwrap single <p> wrapper generated by Google Docs inside <li>
  cleaned = cleaned.replace(/<li([^>]*)>\s*<p[^>]*>((?:(?!<\/?p\b)[\s\S])*?)<\/p>\s*<\/li>/gi, (m, attrs, content) => {
    changesCount++;
    return `<li${attrs}>${content}</li>`;
  });

  // 9. Strip empty paragraphs, empty unstyled divs (multi-pass for nested empties), and redundant breaks
  for (let i = 0; i < 4; i++) {
    const prev = cleaned;
    cleaned = cleaned.replace(/<p[^>]*>\s*(?:&nbsp;|\s)*<\/p>/gi, () => {
      changesCount++;
      return "";
    });
    cleaned = cleaned.replace(/<div>\s*(?:<br\s*\/?>|&nbsp;|\s)*<\/div>/gi, () => {
      changesCount++;
      return "";
    });
    if (cleaned === prev) break;
  }

  cleaned = cleaned.replace(/(?:<br\s*\/?>\s*){3,}/gi, () => {
    changesCount++;
    return "<br><br>";
  });

  // 10. Guarantee strictly balanced <div> / </div> tags
  const balanced = balanceDivTags(cleaned);
  cleaned = balanced.html;
  changesCount += balanced.edits;

  // 11. Promote bold-only section titles to real headings and fix H2/H3 hierarchy
  const promoted = promoteSectionHeadings(cleaned);
  cleaned = promoted.html;
  changesCount += promoted.edits;

  return { cleaned: cleaned.trim(), changesCount };
}

/**
 * Convenience wrapper returning just the cleaned HTML string.
 */
export function cleanArticleHtml(rawHtml: string): string {
  if (!rawHtml) return "";
  return autoFormatArticleHtml(rawHtml).cleaned;
}

/**
 * Alias for RichBlogEditor compatibility.
 */
export function sanitizeArticleContent(rawHtml: string): string {
  return cleanArticleHtml(rawHtml);
}
