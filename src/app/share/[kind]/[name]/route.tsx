import { SITE_URL } from "@/lib/config";
import { getCourse, getEvent, getMember, getPaper, getPost } from "@/lib/data";
import { filmOf } from "@/lib/fieldFilm";
import { isCentred, type Film } from "@/lib/film";
import { authorLine, formatDate, formatDateRange, paperTypeName } from "@/lib/format";
import { pages, type PagePath } from "@/lib/pages";
import { roleOf } from "@/lib/people";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/*
 * The picture that Facebook, WhatsApp, LinkedIn and others show with a link:
 * 1200 × 630 JPEG, drawn from the page's own data and drawn again at most once an hour.
 */
export const revalidate = 3600;
export const generateStaticParams = async () => [];

const WIDTH = 1200;
const HEIGHT = 630;
const NAVY = "#0b2f63";
const GOLD = "#d9a441";

interface Card {
  film: Film;
  kicker: string;
  title: string;
  text: string;
  /** A portrait fills its frame; a poster carries text, so it is shown whole. */
  portrait?: string;
  poster?: string;
}

async function cardOf(kind: string, slug: string): Promise<Card | null> {
  if (kind === "page") {
    const page = pages[`/${slug}` as PagePath];
    return page ? { film: page.film, kicker: "Research Ustad", title: page.heading, text: "" } : null;
  }
  if (kind === "paper") {
    const paper = await getPaper(slug);
    return (
      paper && {
        film: filmOf(paper, paper.status === "published" ? "stacks" : "flask"),
        kicker: [paper.status === "published" ? paperTypeName[paper.type] : "Work in progress", paper.year || ""].filter(Boolean).join(", "),
        title: paper.title,
        text: [authorLine(paper.authors.map((author) => author.name), 2), paper.venue].filter(Boolean).join("\n"),
      }
    );
  }
  if (kind === "member") {
    const member = await getMember(slug);
    return (
      member && {
        film: "people",
        kicker: roleOf(member),
        title: member.name,
        text: [member.position, member.institution].filter(Boolean).join(", "),
        portrait: member.photo,
      }
    );
  }
  if (kind === "course") {
    const course = await getCourse(slug);
    return (
      course && {
        film: "book",
        kicker: course.enrolment,
        title: course.title,
        text: [course.fee, course.open && course.deadline && `Enrol by ${formatDate(course.deadline)}`].filter(Boolean).join(". "),
        poster: course.image,
      }
    );
  }
  if (kind === "event") {
    const event = await getEvent(slug);
    return event && { film: "calendar", kicker: formatDateRange(event.startDate, event.endDate) || "Event", title: event.title, text: event.location, poster: event.image };
  }
  if (kind === "blog") {
    const post = await getPost(slug);
    return post && { film: "pen", kicker: post.category || "Blog", title: post.title, text: [post.author, formatDate(post.date)].filter(Boolean).join(", "), poster: post.image };
  }
  return null;
}

const inProject = (...parts: string[]) => readFile(path.join(process.cwd(), ...parts));
const dataUrl = (picture: Buffer) => `data:image/jpeg;base64,${picture.toString("base64")}`;

/** Dark on the left, where the words are. */
const shade = Buffer.from(
  `<svg width="${WIDTH}" height="${HEIGHT}"><linearGradient id="a"><stop offset=".3" stop-color="${NAVY}"/><stop offset=".56" stop-color="${NAVY}" stop-opacity=".72"/><stop offset=".72" stop-color="${NAVY}" stop-opacity="0"/></linearGradient><rect width="100%" height="100%" fill="url(#a)"/></svg>`
);

/** The still of a film, with its subject in the right half. */
async function background(film: Film, dim: boolean) {
  const still = sharp(await inProject("public", "film", `${film}.webp`)).resize({ height: HEIGHT });
  const { data, info } = await still.toBuffer({ resolveWithObject: true });
  // Wide films have their subject on the right already, the others in the middle
  const left = isCentred(film) ? WIDTH - info.width + 90 : WIDTH - info.width + 130;
  const start = Math.max(0, -left);
  const at = Math.max(0, left);
  const visible = await sharp(data).extract({ left: start, top: 0, width: Math.min(info.width - start, WIDTH - at), height: HEIGHT }).toBuffer();
  const veil = { create: { width: WIDTH, height: HEIGHT, channels: 4 as const, background: { r: 11, g: 47, b: 99, alpha: dim ? 0.55 : 0 } } };
  return dataUrl(
    await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: NAVY } })
      .composite([{ input: visible, left: at, top: 0 }, { input: shade }, { input: await sharp(veil).png().toBuffer() }])
      .jpeg({ quality: 88 })
      .toBuffer()
  );
}

/** An uploaded photo in a form the drawing library can read, or nothing if it does not load. */
async function photo(address: string | undefined, width: number, height: number, whole: boolean) {
  if (!address) return null;
  try {
    const response = await fetch(address, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return null;
    const picture = sharp(Buffer.from(await response.arrayBuffer())).rotate();
    const fitted = whole ? picture.resize(width, height, { fit: "inside" }) : picture.resize(width, height, { fit: "cover", position: "top" });
    const { data, info } = await fitted.flatten({ background: "#ffffff" }).jpeg({ quality: 88 }).toBuffer({ resolveWithObject: true });
    return { src: dataUrl(data), width: info.width, height: info.height };
  } catch {
    return null;
  }
}

const font = async (name: string, file: string) => ({ name, data: await inProject("src", "fonts", "share", `${file}.ttf`) });

const sizeOf = (title: string, narrow: boolean) => {
  const length = title.length * (narrow ? 1.15 : 1);
  return length <= 22 ? 72 : length <= 48 ? 58 : length <= 85 ? 47 : length <= 130 ? 40 : 35;
};

export async function GET(_request: Request, { params }: { params: Promise<{ kind: string; name: string }> }) {
  const { kind, name } = await params;
  const slug = name.match(/^(.+)\.jpg$/)?.[1];
  const card = slug ? await cardOf(kind, decodeURIComponent(slug)) : null;
  if (!card) return new Response("Not found", { status: 404 });

  const [portrait, poster, emblem, ...fonts] = await Promise.all([
    photo(card.portrait, 330, 412, false),
    photo(card.poster, 430, 470, true),
    inProject("public", "brand", "emblem.png"),
    font("Baskerville", "baskerville"),
    font("Baskerville Ext", "baskerville-ext"),
    font("Manrope", "manrope"),
    font("Manrope Ext", "manrope-ext"),
  ]);
  const picture = portrait ?? poster;
  const film = await background(card.film, picture !== null);

  const drawn = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: NAVY, color: "white", fontFamily: "Manrope, Manrope Ext" }}>
        {/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={film} width={WIDTH} height={HEIGHT} style={{ position: "absolute", top: 0, left: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "54px 0 54px 64px", width: picture ? 680 : 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "Baskerville", fontSize: 32, letterSpacing: -0.6 }}>
            <img src={`data:image/png;base64,${emblem.toString("base64")}`} width={62} height={62} style={{ borderRadius: 31, background: "white", padding: 3 }} />
            Research Ustad
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {card.kicker && kind !== "page" && <div style={{ display: "flex", color: GOLD, fontSize: 27, marginBottom: 14 }}>{card.kicker}</div>}
            <div style={{ display: "block", lineClamp: 5, fontFamily: "Baskerville, Baskerville Ext", fontSize: sizeOf(card.title, !!picture), lineHeight: 1.2, letterSpacing: -1 }}>{card.title}</div>
            {card.text && (
              <div style={{ display: "block", lineClamp: 2, whiteSpace: "pre-wrap", marginTop: 22, fontSize: 26, lineHeight: 1.45, color: "rgba(255,255,255,0.86)" }}>{card.text}</div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, color: "rgba(255,255,255,0.86)" }}>
            <div style={{ display: "flex", width: 54, height: 4, background: GOLD }} />
            {new URL(SITE_URL).host}
          </div>
        </div>
        {picture && (
          <div style={{ display: "flex", position: "absolute", top: 0, right: 56, height: HEIGHT, alignItems: "center" }}>
            <div style={{ display: "flex", background: "white", padding: 8 }}>
              <img {...picture} />
            </div>
          </div>
        )}
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts }
  );
  // A JPEG is a fifth of the size; WhatsApp leaves out heavy pictures
  const jpeg = await sharp(Buffer.from(await drawn.arrayBuffer())).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" } });
}
