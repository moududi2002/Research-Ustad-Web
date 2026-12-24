import { cn } from "@/lib/cn";
import { Check } from "lucide-react";

export default function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-5", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ru-gold text-ru-navy-deep">
            <Check className="size-4" strokeWidth={2.5} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
