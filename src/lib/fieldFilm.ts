import type { Film } from "@/components/ui/HeroFilm";
import { researchAreas } from "./researchAreas";
import type { Paper } from "./types";

type Fielded = Pick<Paper, "id" | "fields">;

/* Narrow fields first: most papers also count as AI, which says less about them. */
const order = ["climate", "social", "health", "security", "data", "ai"];
const ranked = (paper: Fielded) => order.filter((key) => paper.fields.includes(key));
const filmFor = (key: string) => researchAreas.find((area) => area.key === key)!.film;

/** The film that stands for a paper: its most specific field. */
export function filmOf(paper: Fielded, fallback: Film): Film {
  const [key] = ranked(paper);
  return key ? filmFor(key) : fallback;
}

/** Films for papers shown side by side: each takes whichever of its own fields has been used least so far. */
export function filmsOf(papers: Fielded[], fallback: Film): Record<string, Film> {
  const used: Record<string, number> = {};
  return Object.fromEntries(
    papers.map((paper) => {
      const [key] = ranked(paper).sort((a, b) => (used[a] ?? 0) - (used[b] ?? 0));
      if (!key) return [paper.id, fallback];
      used[key] = (used[key] ?? 0) + 1;
      return [paper.id, filmFor(key)];
    })
  );
}
