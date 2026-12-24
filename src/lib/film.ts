/** Each name is a film in /public/film: <name>.av1.mp4, <name>.mp4 and a still, <name>.webp. */
export type Film =
  | "home" | "home-tall" | "stacks" | "flask" | "globe" | "trophy" | "people" | "tree"
  | "book" | "bulb" | "speech" | "calendar" | "pen" | "plane" | "shield" | "flock" | "stairs"
  | "field-ai" | "field-health" | "field-security" | "field-climate" | "field-social" | "field-data"
  | "compass" | "gears" | "key" | "cap" | "coins" | "receipt";

/** Films with their subject in the middle of a 3:2 picture; the others are wide, with it on the right. */
export const isCentred = (film: Film) => /^(field-|compass|gears|key|stairs)/.test(film);
