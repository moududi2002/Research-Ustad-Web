import { ExternalLink } from "lucide-react";
import { actionClass } from "./ui";

/** Opens the public page of what is being edited. */
export default function ViewLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" className={actionClass("line")}>
      <ExternalLink aria-hidden className="size-4.5" />
      {children}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
