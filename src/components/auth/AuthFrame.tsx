import Arcs from "@/components/ui/Arcs";
import type { ReactNode } from "react";

export default function AuthFrame({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <div className="grid lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-2">
      <div className="ru-dark relative flex items-end overflow-hidden bg-ru-navy px-5 py-14 text-white sm:px-8 lg:px-12 lg:py-20 lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))]">
        <Arcs className="-left-[10rem] -top-[12rem] size-[46rem] text-ru-navy-deep/55 lg:size-[58rem]" />
        <div className="relative">
          <h1 className="ru-h1">{title}</h1>
          <p className="ru-lead mt-5 max-w-[30rem] text-white/80">{lead}</p>
        </div>
      </div>
      <div className="flex items-center px-5 py-14 sm:px-8 lg:px-20 lg:py-20">
        <div className="w-full max-w-[27rem]">{children}</div>
      </div>
    </div>
  );
}
