import type { Metadata } from "next";
import { SITE_URL } from "./config";
import { pages, type PagePath } from "./pages";
import { contact } from "./site";

export type ShareKind = "page" | "paper" | "member" | "course" | "event" | "blog";

/** The picture for a shared link, drawn by src/app/share. */
export const shareImage = (kind: ShareKind, slug: string) => `/share/${kind}/${slug}.jpg`;

interface Shared {
  title: string;
  /** For long titles, after which the site name would only be cut off. */
  alone?: boolean;
  description: string;
  path: string;
  image: string;
  type?: "website" | "article" | "profile";
  published?: string;
  changed?: string;
  authors?: string[];
}

/** Title, description, address and preview of a page, the same for search engines and social networks. */
export function shareMeta({ title, alone, description, path, image, type = "website", published, changed, authors }: Shared): Metadata {
  return {
    title: alone ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: "Research Ustad",
      locale: "en_US",
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title, type: "image/jpeg" }],
      ...(type === "article" ? { type, publishedTime: published, modifiedTime: changed, authors } : { type }),
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: title }] },
  };
}

export const pageMeta = (path: PagePath): Metadata => {
  const { title, description } = pages[path];
  return shareMeta({ title, description, path, image: shareImage("page", path.slice(1)) });
};

/* ── For schema.org ─────────────────────────────────────── */

export const absolute = (path: string) => `${SITE_URL}${path}`;
const ORGANIZATION = absolute("/#organization");

/** Names the organization on other pages; the full entry is on the homepage. */
export const organization = { "@type": "Organization", "@id": ORGANIZATION, name: "Research Ustad", url: SITE_URL };

export const organizationFull = {
  "@type": ["Organization", "ResearchOrganization"],
  "@id": ORGANIZATION,
  name: "Research Ustad",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: absolute("/brand/icon-512.png"), width: 512, height: 512 },
  image: absolute("/opengraph-image.png"),
  slogan: "Empowering Minds. Advancing Research. Shaping Tomorrow.",
  description:
    "An interdisciplinary research and academic development organization: publications, mentorship, research training and international collaboration.",
  email: contact.email,
  telephone: contact.whatsapp,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "customer support", telephone: contact.phone, email: contact.email },
  ],
  sameAs: [contact.facebook, contact.linkedin, contact.youtube],
};

export const website = {
  "@type": "WebSite",
  "@id": absolute("/#website"),
  name: "Research Ustad",
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": ORGANIZATION },
};

/** The entries of a list page, in the order shown. */
export const itemList = (items: { name: string; path: string }[]) => ({
  "@type": "ItemList",
  numberOfItems: items.length,
  itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: absolute(item.path) })),
});

/** "BDT 1,500" and "Free" as an offer; nothing when no fee is known. */
export function offer(fee: string, url: string, open = true) {
  const price = /^free$/i.test(fee) ? 0 : Number(fee.replace(/[^\d.]/g, "")) || undefined;
  return price === undefined
    ? undefined
    : { "@type": "Offer", price, priceCurrency: "BDT", url, availability: `https://schema.org/${open ? "InStock" : "SoldOut"}`, category: price ? "Paid" : "Free" };
}

/** "Bangla, English" as language codes. */
export const languages = (text: string) => {
  const codes = [/bangla|bengali/i.test(text) && "bn", /english/i.test(text) && "en"].filter(Boolean);
  return codes.length ? codes : undefined;
};

export const isOnline = (place: string) => /\b(online|zoom|google meet|meet|teams|virtual|webinar)\b/i.test(place);
