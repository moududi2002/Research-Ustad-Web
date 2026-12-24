import Image from "next/image";
import type { ReactNode } from "react";

const greeting = () => {
  const hour = Number(new Date().toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: "Asia/Dhaka" }));
  return hour >= 4 && hour < 12 ? "Good morning" : hour >= 12 && hour < 17 ? "Good afternoon" : "Good evening";
};

/** Blue band that opens the dashboard. */
export default function Greeting({ name, children }: { name?: string; children: ReactNode }) {
  return (
    <header className="ru-dark relative overflow-hidden bg-ru-navy text-white">
      <Image
        src="/film/flock.webp"
        alt=""
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 1250px"
        className="object-cover object-right opacity-40 [mask-image:linear-gradient(90deg,transparent_18%,#000_70%)] sm:opacity-70"
      />
      <div className="relative px-6 py-9 sm:px-9 sm:py-12">
        <h1 className="max-w-[30ch] font-ru-display text-[clamp(1.65rem,1.3rem+1.5vw,2.5rem)] leading-[1.2] tracking-[-0.022em]">
          {greeting()}
          {name && `, ${name}`}.
        </h1>
        <p className="mt-3 max-w-[34rem] text-white/85">{children}</p>
      </div>
    </header>
  );
}
