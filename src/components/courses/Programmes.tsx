import FilmTile from "@/components/ui/FilmTile";

const programmes = [
  {
    film: "bulb",
    title: "Trending skills",
    href: "/trending",
    text: "Cybersecurity, AI & machine learning, data science, and LLMs.",
  },
  {
    film: "cap",
    title: "Higher study",
    href: "/higher-study",
    text: "Abroad opportunities, scholarships, university guidance, and application support.",
  },
  {
    film: "speech",
    title: "Language",
    href: "/language",
    text: "IELTS and PTE preparation, academic writing, and communication skills.",
  },
] as const;

/** Programmes that have been announced but have not opened yet. */
export default function Programmes({ except }: { except?: string }) {
  const shown = programmes.filter((programme) => programme.title.toLowerCase() !== except?.toLowerCase());
  return (
    <ul className={shown.length === 2 ? "grid gap-4 md:grid-cols-2" : "grid gap-4 md:grid-cols-3"}>
      {shown.map((programme) => (
        <li key={programme.href}>
          <FilmTile {...programme} note="Coming soon" />
        </li>
      ))}
    </ul>
  );
}
