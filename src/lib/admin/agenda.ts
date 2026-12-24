import "server-only";
import { textOf } from "../html";

/*
 * The agenda of an event is typed as plain lines and stored as the HTML that the
 * event page shows. A line that begins with "-" is a point of a list.
 */

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function agendaHtml(text: string): string {
  const blocks: string[] = [];
  let points: string[] = [];
  const close = () => {
    if (points.length) blocks.push(`<ul>${points.map((point) => `<li>${point}</li>`).join("")}</ul>`);
    points = [];
  };
  for (const line of text.split("\n").map((item) => item.trim())) {
    const point = line.match(/^[-*•]\s*(.+)$/);
    if (point) points.push(escape(point[1]));
    else {
      close();
      if (line) blocks.push(`<p>${escape(line)}</p>`);
    }
  }
  close();
  return blocks.join("");
}

export const linesOf = (html: unknown): string =>
  typeof html !== "string"
    ? ""
    : [...html.matchAll(/<(li|p|h[1-6]|blockquote|td|th)\b[^>]*>(.*?)<\/\1>/gis)]
        .map(([, tag, inner]) => {
          const line = textOf(inner);
          return line && (tag.toLowerCase() === "li" ? `- ${line}` : line);
        })
        .filter(Boolean)
        .join("\n") || textOf(html);
