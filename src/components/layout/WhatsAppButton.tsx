import { WhatsApp } from "@/components/ui/BrandIcons";
import { contact } from "@/lib/site";

export default function WhatsAppButton() {
  return (
    <aside aria-label="Quick contact">
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 grid size-13 place-items-center rounded-full bg-ru-navy text-white shadow-[0_6px_20px_-6px_rgb(38_39_68/0.55)] ring-1 ring-white/25 transition-colors hover:bg-ru-blue sm:bottom-6 sm:right-6"
      >
        <WhatsApp className="size-6" />
        <span className="sr-only">Chat with us on WhatsApp</span>
      </a>
    </aside>
  );
}
