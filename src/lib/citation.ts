import type { PaperDetail } from "./types";

/** "Md. Jahidul Islam" → "Islam, M. J." */
const shortName = (name: string) => {
  const parts = name.replace(/^(dr|prof|engr)\.?\s+/i, "").split(/\s+/);
  const last = parts.pop() ?? "";
  const initials = parts.map((part) => `${part[0].toUpperCase()}.`).join(" ");
  return initials ? `${last}, ${initials}` : last;
};

export function apa(paper: PaperDetail) {
  const names = paper.authors.map((author) => shortName(author.name));
  const authors = names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names.at(-1)}` : names[0] ?? "";
  const venue = [paper.venue, paper.volume].filter(Boolean).join(", ");
  const start = `${authors} (${paper.year || "n.d."}).`.trim();
  return [start, `${paper.title.replace(/\.$/, "")}.`, venue && `${venue}.`, paper.doi ? `https://doi.org/${paper.doi}` : paper.link]
    .filter(Boolean)
    .join(" ");
}

export function bibtex(paper: PaperDetail) {
  const kind = { journal: "article", conference: "inproceedings", "book chapter": "incollection" }[paper.type];
  const venueKey = paper.type === "journal" ? "journal" : "booktitle";
  const surname = (paper.authors[0]?.name.split(/\s+/).at(-1) ?? "paper").toLowerCase().replace(/[^a-z]/g, "");
  const word = paper.title.toLowerCase().match(/[a-z]{4,}/)?.[0] ?? "";
  const fields: [string, string | number | undefined][] = [
    ["title", `{${paper.title}}`],
    ["author", paper.authors.map((author) => author.name).join(" and ")],
    [venueKey, paper.venue],
    ["volume", paper.volume],
    ["year", paper.year || undefined],
    ["doi", paper.doi],
    ["url", paper.doi ? undefined : paper.link],
  ];
  const lines = fields.filter(([, value]) => value).map(([key, value]) => `  ${key} = {${value}}`);
  return `@${kind}{${surname}${paper.year || ""}${word},\n${lines.join(",\n")}\n}`;
}
