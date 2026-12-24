"use client";

import { logout } from "@/lib/actions";
import { cn } from "@/lib/cn";
import { paymentLogout } from "@/lib/payment/actions";
import type { Role } from "@/lib/session";
import {
  Award,
  BellRing,
  CalendarDays,
  CreditCard,
  ExternalLink,
  FileText,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  Link2,
  LogOut,
  Menu,
  PenLine,
  Presentation,
  ReceiptText,
  SearchCheck,
  ShieldCheck,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import Thumb from "./Thumb";
import { ToastProvider } from "./Toaster";

interface Entry {
  name: string;
  href: string;
  icon: LucideIcon;
}

type Nav = { name?: string; entries: Entry[] }[];

const adminNav = (role: Role): Nav => [
  { entries: [{ name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard }] },
  {
    name: "Website",
    entries: [
      { name: "Team members", href: "/admin/dashboard/members", icon: Users },
      { name: "Papers", href: "/admin/dashboard/papers", icon: FileText },
      { name: "Blog", href: "/admin/dashboard/blog", icon: PenLine },
      { name: "Courses", href: "/admin/dashboard/courses", icon: GraduationCap },
      { name: "Events", href: "/admin/dashboard/events", icon: CalendarDays },
      { name: "Achievements", href: "/admin/dashboard/achievements", icon: Award },
      { name: "Conferences", href: "/admin/dashboard/conferences", icon: Presentation },
    ],
  },
  { name: "Money", entries: [{ name: "Payments", href: "/payment/dashboard", icon: CreditCard }] },
  {
    name: "You",
    entries: [
      { name: "My profile", href: "/admin/dashboard/profile", icon: UserRound },
      { name: "Account", href: "/admin/dashboard/account", icon: KeyRound },
      ...(role === "superAdmin" ? [{ name: "Super admin", href: "/admin/dashboard/super-admin", icon: ShieldCheck }] : []),
    ],
  },
];

const memberNav: Nav = [
  { entries: [{ name: "Overview", href: "/user/dashboard", icon: LayoutDashboard }] },
  {
    name: "Your work",
    entries: [
      { name: "My papers", href: "/user/dashboard/papers", icon: FileText },
      { name: "My blog posts", href: "/user/dashboard/blog", icon: PenLine },
    ],
  },
  {
    name: "You",
    entries: [
      { name: "My profile", href: "/user/dashboard/profile", icon: UserRound },
      { name: "Account", href: "/user/dashboard/account", icon: KeyRound },
    ],
  },
];

const paymentNav: Nav = [
  { entries: [{ name: "Overview", href: "/payment/dashboard", icon: LayoutDashboard }] },
  {
    name: "Payments",
    entries: [
      { name: "All payments", href: "/payment/dashboard/transactions", icon: ReceiptText },
      { name: "New payment link", href: "/payment/dashboard/new", icon: Link2 },
      { name: "Check a payment", href: "/payment/dashboard/check", icon: SearchCheck },
      { name: "PayStation notices", href: "/payment/dashboard/notices", icon: BellRing },
    ],
  },
];

/** The payment dashboard uses the same frame, with a login of its own. */
type Area = Role | "payment";
const navOf = (role: Area) => (role === "payment" ? paymentNav : role === "user" ? memberNav : adminNav(role));
const roleName: Record<Area, string> = { user: "Member", admin: "Admin", superAdmin: "Super admin", payment: "Payment account" };

export interface ShellUser {
  name: string;
  photo?: string;
  role: Area;
}

export default function Shell({ user, children }: { user: ShellUser; children: ReactNode }) {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  useEffect(() => drawer.current?.close(), [pathname]);

  return (
    <ToastProvider>
      <div className="min-h-dvh bg-ru-mist text-base lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
        <header className="ru-dark sticky top-0 hidden h-dvh bg-ru-navy-deep lg:block">
          <Sidebar user={user} pathname={pathname} />
        </header>

        <header className="ru-dark sticky top-0 z-40 flex h-16 items-center justify-between bg-ru-navy-deep pl-5 pr-2.5 text-white lg:hidden">
          <Brand />
          <button
            type="button"
            onClick={() => drawer.current?.showModal()}
            className="flex min-h-11 cursor-pointer items-center gap-2.5 px-2.5 font-semibold"
          >
            Menu
            <Menu aria-hidden className="size-6" />
          </button>
        </header>
        <dialog
          ref={drawer}
          aria-label="Dashboard menu"
          onClick={(event) => event.target === event.currentTarget && drawer.current?.close()}
          className="ru-dialog ru-drawer ru-dark ml-auto mr-0 h-dvh max-h-none w-[min(19rem,88vw)] max-w-none bg-ru-navy-deep"
        >
          <button
            type="button"
            onClick={() => drawer.current?.close()}
            className="absolute right-2.5 top-3 z-10 grid size-11 cursor-pointer place-items-center text-white hover:bg-white/10"
          >
            <X aria-hidden className="size-6" />
            <span className="sr-only">Close menu</span>
          </button>
          <Sidebar user={user} pathname={pathname} />
        </dialog>

        <main id="content" className="min-w-0 px-5 pb-10 pt-7 sm:px-8 lg:px-10 lg:pt-10">
          <div className="mx-auto max-w-[78rem]">{children}</div>
        </main>
      </div>
    </ToastProvider>
  );
}

const Brand = () => (
  <Link href="/" className="flex items-center gap-3 text-white">
    <Image src="/brand/emblem.png" alt="" width={72} height={72} className="size-9 rounded-full bg-white p-0.5" />
    <span className="font-ru-display text-[1.1875rem] leading-none tracking-[-0.03em]">Research Ustad</span>
  </Link>
);

const row = "flex min-h-11 w-full items-center gap-3 border-l-[3px] px-5 text-[0.9688rem] transition-colors duration-200";

function Sidebar({ user, pathname }: { user: ShellUser; pathname: string }) {
  const nav = navOf(user.role);
  const paying = user.role === "payment";
  const home = nav[0].entries[0].href;
  const person = (
    <>
      <Thumb src={user.photo} name={user.name} className="size-10 rounded-full bg-ru-blue" />
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-[0.9375rem] font-semibold">{user.name}</span>
        <span className="text-[0.875rem] text-white/70">{roleName[user.role]}</span>
      </span>
    </>
  );
  return (
    <div className="flex h-full flex-col overflow-y-auto text-white">
      <div className="px-5 pb-6 pt-5">
        <Brand />
      </div>
      <nav aria-label="Dashboard" className="flex-1 space-y-5">
        {nav.map((group, index) => (
          <div key={index}>
            {group.name && <p className="mb-1.5 px-[1.4375rem] text-[0.875rem] text-white/65">{group.name}</p>}
            <ul>
              {group.entries.map(({ name, href, icon: Icon }) => {
                const current = href === home ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        row,
                        current
                          ? "border-ru-gold bg-white/10 font-semibold text-white"
                          : "border-transparent text-white/80 hover:bg-white/[0.06] hover:text-white"
                      )}
                    >
                      <Icon aria-hidden className={cn("size-[1.1875rem] shrink-0", current && "text-ru-gold")} strokeWidth={1.75} />
                      {name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="mt-6 border-t border-white/15 pb-3 pt-3">
        <a href="/" target="_blank" className={cn(row, "border-transparent text-white/80 hover:bg-white/[0.06] hover:text-white")}>
          <ExternalLink aria-hidden className="size-[1.1875rem]" strokeWidth={1.75} />
          View website
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <form action={paying ? paymentLogout : logout}>
          <button type="submit" className={cn(row, "cursor-pointer border-transparent text-white/80 hover:bg-white/[0.06] hover:text-white")}>
            <LogOut aria-hidden className="size-[1.1875rem]" strokeWidth={1.75} />
            Log out
          </button>
        </form>
        {paying ? (
          <div className="mt-2 flex items-center gap-3 px-5 py-2.5">{person}</div>
        ) : (
          <Link href={`${home}/account`} className="mt-2 flex items-center gap-3 px-5 py-2.5 hover:bg-white/[0.06]">
            {person}
          </Link>
        )}
      </div>
    </div>
  );
}
