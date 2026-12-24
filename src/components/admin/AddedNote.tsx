import Link from "next/link";

/** What was added since the page was opened; the empty form for the next one is below it. */
export default function AddedNote({ added, one, href }: { added: { id: string; name: string }[]; one: string; href: string }) {
  if (added.length === 0) return null;
  return (
    <div className="ru-pop mb-6 border-l-[3px] border-ru-gold bg-white px-5 py-4">
      <p className="font-semibold text-ru-navy">
        Added now: {added.length}. The form is ready for the next {one}.
      </p>
      <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
        {added.map((item) => (
          <li key={item.id}>
            <Link href={`${href}/${item.id}`} className="ru-link text-ru-gold-ink">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
