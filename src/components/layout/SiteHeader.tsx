"use client";

import { logout } from "@/lib/actions";
import { Facebook, LinkedIn, YouTube } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { dashboardPath, ROLE_COOKIE } from "@/lib/session";
import { contact, mainNav, type NavEntry } from "@/lib/site";

const socials = [
  { icon: Facebook, href: contact.facebook, label: "Facebook" },
  { icon: LinkedIn, href: contact.linkedin, label: "LinkedIn" },
  { icon: YouTube, href: contact.youtube, label: "YouTube" },
];

const matches = (pathname: string, href: string) =>
  href !== "/" && !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

const isCurrent = (pathname: string, entry: NavEntry) =>
  matches(pathname, entry.href) || !!entry.children?.some((child) => matches(pathname, child.href));

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/brand/emblem.png"
        alt=""
        width={96}
        height={96}
        priority
        className={cn("size-11 lg:size-12", light && "rounded-full bg-white p-1")}
      />
      <span
        className={cn(
          "whitespace-nowrap font-ru-display text-[1.25rem] leading-none tracking-[-0.03em] lg:text-[1.4rem]",
          light ? "text-white" : "text-ru-logo"
        )}
      >
        Research Ustad
      </span>
    </span>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);

  // The cookie only decides which link to show; it is checked again on arrival.
  useEffect(() => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${ROLE_COOKIE}=([^;]+)`));
    setRole(match ? decodeURIComponent(match[1]) : null);
  }, [pathname]);

  useEffect(() => {
    setOpenMenu(null);
    drawer.current?.close();
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      nav.current?.querySelector<HTMLButtonElement>(`[data-menu="${openMenu}"]`)?.focus();
      setOpenMenu(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu]);

  const closeDrawer = () => drawer.current?.close();

  return (
    // The slim top bar scrolls away; the main bar stays.
    <header className="sticky top-0 z-50 xl:-top-9">
      <div className="ru-dark hidden h-9 bg-ru-navy-deep text-[0.8125rem] text-white/80 xl:block">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-12">
          <div className="flex gap-8">
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              WhatsApp {contact.whatsapp}
            </a>
          </div>
          <div className="flex items-center gap-7">
            <ul className="flex items-center gap-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-8 place-items-center transition-colors hover:text-ru-gold"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
            {role ? (
              <>
                <Link href={dashboardPath(role)} className="font-semibold text-white hover:text-ru-gold">
                  My account
                </Link>
                <form action={logout}>
                  <button type="submit" className="cursor-pointer hover:text-white">
                    Log out
                  </button>
                </form>
              </>
            ) : (
              <Link href="/login" className="font-semibold text-white hover:text-ru-gold">
                Log in
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="border-b border-ru-line bg-white">
        <div className="mx-auto flex h-[4.5rem] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:h-20">
          <Link href="/" aria-label="Research Ustad, home">
            <Wordmark />
          </Link>

          {/* Desktop */}
          <nav ref={nav} aria-label="Main" className="hidden h-full xl:block">
            <ul className="flex h-full items-stretch gap-1 text-[0.9375rem] font-medium">
              {mainNav.map((entry) => {
                const current = isCurrent(pathname, entry);
                const open = openMenu === entry.name;
                const itemClass = cn(
                  "relative flex h-full items-center gap-1.5 px-3 -outline-offset-4! transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:origin-left after:bg-ru-gold after:transition-transform after:duration-300 after:ease-ru hover:after:scale-x-100",
                  current || open ? "after:scale-x-100" : "after:scale-x-0"
                );

                if (!entry.children) {
                  return (
                    <li key={entry.name}>
                      <Link
                        href={entry.href}
                        aria-current={current ? "page" : undefined}
                        onMouseEnter={() => setOpenMenu(null)}
                        className={itemClass}
                      >
                        {entry.name}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={entry.name}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(entry.name)}
                    onMouseLeave={() => setOpenMenu(null)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpenMenu(null);
                    }}
                  >
                    <button
                      type="button"
                      data-menu={entry.name}
                      aria-expanded={open}
                      aria-controls={`menu-${entry.name.replace(/\W+/g, "-")}`}
                      onClick={(event) => {
                        // detail is 0 for keyboard activation, where hover has not opened the menu
                        if (event.detail === 0) setOpenMenu(open ? null : entry.name);
                        else setOpenMenu(entry.name);
                      }}
                      className={cn(itemClass, "cursor-pointer")}
                    >
                      {entry.name}
                      <ChevronDown
                        aria-hidden
                        className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")}
                      />
                    </button>
                    {open && (
                      <div
                        id={`menu-${entry.name.replace(/\W+/g, "-")}`}
                        className={cn(
                          "ru-pop absolute top-full w-[21.5rem] border border-t-0 border-ru-line bg-white py-3 shadow-[0_24px_40px_-24px_rgb(7_31_68/0.35)]",
                          // The last menu opens towards the page, not off its edge
                          entry.name === "News & Events" ? "right-0" : "left-0"
                        )}
                      >
                        <ul>
                          {entry.children.map((child) => (
                            <li key={child.name}>
                              <Link
                                href={child.href}
                                onClick={() => setOpenMenu(null)}
                                aria-current={matches(pathname, child.href) ? "page" : undefined}
                                className="block px-6 py-2.5 transition-colors hover:bg-ru-mist aria-[current=page]:bg-ru-mist"
                              >
                                <span className="block font-semibold leading-snug text-ru-navy">{child.name}</span>
                                <span className="block text-[0.8125rem] font-normal leading-snug text-ru-muted">
                                  {child.note}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile and tablet */}
          <button
            type="button"
            onClick={() => drawer.current?.showModal()}
            className="-mr-2 grid size-11 cursor-pointer place-items-center text-ru-navy xl:hidden"
          >
            <Menu aria-hidden className="size-6" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
        className="ru-dialog ru-drawer ru-dark m-0 ml-auto h-dvh max-h-none w-full max-w-[27rem] bg-ru-navy text-white"
      >
        <div className="flex min-h-full flex-col px-5 pb-8 sm:px-8">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <Link href="/" onClick={closeDrawer} aria-label="Research Ustad, home">
              <Wordmark light />
            </Link>
            <button
              type="button"
              onClick={closeDrawer}
              className="-mr-2 grid size-11 cursor-pointer place-items-center"
            >
              <X aria-hidden className="size-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-2 flex-1">
            <ul>
              {mainNav.map((entry) => {
                const current = isCurrent(pathname, entry);
                return (
                  <li key={entry.name} className="border-b border-white/15">
                    {entry.children ? (
                      <details className="group/menu" open={current || undefined}>
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-ru-display text-[1.25rem] tracking-tight [&::-webkit-details-marker]:hidden">
                          {entry.name}
                          <ChevronDown
                            aria-hidden
                            className="size-5 text-ru-gold transition-transform duration-300 group-open/menu:rotate-180"
                          />
                        </summary>
                        <ul className="pb-4">
                          {entry.children.map((child) => (
                            <li key={child.name}>
                              <Link
                                href={child.href}
                                onClick={closeDrawer}
                                aria-current={matches(pathname, child.href) ? "page" : undefined}
                                className="flex min-h-11 items-center pl-4 text-white/85 aria-[current=page]:font-semibold aria-[current=page]:text-ru-gold"
                              >
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link
                        href={entry.href}
                        onClick={closeDrawer}
                        aria-current={current ? "page" : undefined}
                        className="flex min-h-14 items-center font-ru-display text-[1.25rem] tracking-tight aria-[current=page]:text-ru-gold"
                      >
                        {entry.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8 space-y-5">
            {role ? (
              <div className="flex gap-3">
                <Link
                  href={dashboardPath(role)}
                  onClick={closeDrawer}
                  className="flex min-h-12 flex-1 items-center justify-center bg-white font-semibold text-ru-navy"
                >
                  My account
                </Link>
                <form action={logout} className="flex-1">
                  <button type="submit" className="min-h-12 w-full cursor-pointer border border-white/50 font-semibold">
                    Log out
                  </button>
                </form>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={closeDrawer}
                className="flex min-h-12 items-center justify-center bg-white font-semibold text-ru-navy"
              >
                Log in
              </Link>
            )}
            <p className="text-[0.9375rem] text-white/75">
              <a href={`mailto:${contact.email}`} className="ru-link text-white">
                {contact.email}
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
