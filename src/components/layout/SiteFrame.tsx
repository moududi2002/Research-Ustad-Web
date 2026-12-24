"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Header and footer of the public site. The dashboard has a frame of its own. */
export default function SiteFrame({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  const pathname = usePathname();
  if (/^\/(admin|user|payment\/dashboard)(\/|$)/.test(pathname)) return children;
  return (
    <>
      {header}
      <main id="content" className="min-h-[60vh]">
        {children}
      </main>
      {footer}
    </>
  );
}
