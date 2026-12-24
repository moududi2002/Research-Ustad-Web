import HeroFilm from "@/components/ui/HeroFilm";
import type { ReactNode } from "react";

export default function AuthFrame({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <div className="grid lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-2">
      <div className="ru-dark relative overflow-hidden bg-ru-navy px-5 py-12 text-white sm:px-8 lg:px-12 lg:py-16 lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))]">
        <HeroFilm film="home-tall" className="inset-0 hidden object-cover object-bottom lg:block" buttonClassName="hidden lg:grid" />
        <div aria-hidden className="absolute inset-0 hidden bg-linear-to-b from-ru-navy from-20% to-transparent to-55% lg:block" />
        <div className="relative">
          <h1 className="ru-h1">{title}</h1>
          <p className="ru-lead mt-5 max-w-[30rem] text-white/85">{lead}</p>
        </div>
      </div>
      <div className="flex items-center px-5 py-14 sm:px-8 lg:px-20 lg:py-20">
        <div className="w-full max-w-[27rem]">{children}</div>
      </div>
    </div>
  );
}
