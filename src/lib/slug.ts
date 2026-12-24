/** "Dr. Abu Saleh Musa Miah" → "dr-abu-saleh-musa-miah" */
export const slugOf = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const small = new Set(
  "a an the of for and in on using with to via from by at based towards toward its is are".split(" ")
);

/**
 * The first main words of the title and the last eight characters of the id:
 * "systematic-survey-blockchain-enabled-artificial-intelligence-industrial-516bed2d".
 * The code alone finds the paper, so a link keeps working after its title is corrected.
 */
export const paperSlug = (title: string, id: string) =>
  [...slugOf(title).split("-").filter((word) => word && !small.has(word)).slice(0, 7), id.slice(-8)].join("-");

/** The code at the end of a paper's address, or undefined if it has none. */
export const paperCode = (slug: string) => slug.toLowerCase().match(/(?:^|-)([0-9a-f]{8})$/)?.[1];
