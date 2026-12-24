import "server-only";
import sanitizeHtml from "sanitize-html";
import { clean } from "./format";

/**
 * Text written in the dashboard's editor arrives as HTML. Members can write
 * posts too, so scripts, event handlers, inline styles and unknown embeds are
 * removed before anything is put on a page.
 */
export const safeHtml = (value: unknown): string =>
  typeof value !== "string"
    ? ""
    : sanitizeHtml(value.normalize("NFKC"), {
        allowedTags: [
          "h1", "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "ul", "ol", "li", "strong", "b", "em", "i", "u", "s",
          "sub", "sup", "mark", "code", "pre", "blockquote", "a", "img", "figure", "figcaption",
          "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
        ],
        allowedAttributes: {
          a: ["href", "target", "rel"],
          img: ["src", "alt", "width", "height", "loading"],
          figure: ["class"],
          ol: ["start"],
          th: ["colspan", "rowspan", "scope"],
          td: ["colspan", "rowspan"],
        },
        allowedClasses: { figure: ["table", "image"] },
        allowedSchemes: ["http", "https", "mailto", "tel"],
        transformTags: {
          h1: "h2", // the page already has its own h1
          a: (tagName, attribs): sanitizeHtml.Tag => ({
            tagName,
            attribs: /^https?:/i.test(attribs.href || "")
              ? { href: attribs.href, target: "_blank", rel: "noopener noreferrer" }
              : ({ href: attribs.href || "" } as sanitizeHtml.Attributes),
          }),
          img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, alt: attribs.alt || "", loading: "lazy" } }),
        },
        exclusiveFilter: (frame) => frame.tag === "p" && !frame.text.trim() && !frame.mediaChildren.length,
      });

export const textOf = (value: unknown): string =>
  typeof value !== "string"
    ? ""
    : clean(
        sanitizeHtml(value.replace(/<\/(p|h\d|li|blockquote|td|th)>/gi, " "), { allowedTags: [], allowedAttributes: {} })
          .replace(/&nbsp;/g, " ")
          .replace(/&amp;/g, "&")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&quot;/g, "\"")
          .replace(/&#39;/g, "’")
      );
