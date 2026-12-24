import HeroFilm from "@/components/ui/HeroFilm";
import { MoreLink, Wrap } from "@/components/ui/primitives";
import Poster from "@/components/ui/Poster";
import { formatDate, oneLine } from "@/lib/format";
import type { EventItem, Notice, Post } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import Rail from "./Rail";

export default function Community({
  achievements,
  conferences,
  events,
  posts,
}: {
  achievements: Notice[];
  conferences: Notice[];
  events: EventItem[];
  posts: Post[];
}) {
  const post = posts[0];
  return (
    <>
      {achievements.length > 0 && (
        <section id="achievements" className="ru-dark overflow-hidden bg-ru-navy-deep py-20 text-white lg:py-28">
          <Wrap>
            <Rail
              label="achievements"
              heading={<h2 className="ru-h2 max-w-[20ch]">Milestones our members have reached.</h2>}
            >
              {achievements.slice(0, 12).map((item) => (
                <li key={item.id} className="w-[80%] max-w-[23rem] shrink-0 snap-start sm:w-[21rem]">
                  <Link href={`/achievements#${item.slug}`} className="group block">
                    <Poster src={item.image} alt="" sizes="370px" className="aspect-square bg-white" />
                    <span className="mt-5 text-[1.0625rem] font-semibold leading-snug line-clamp-3">{item.title}</span>
                    {item.description && (
                      <span className="mt-2 text-[0.9375rem] leading-relaxed text-white/75 line-clamp-3">
                        {oneLine(item.description)}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </Rail>
            <MoreLink href="/achievements" className="mt-8">
              All achievements
            </MoreLink>
          </Wrap>
        </section>
      )}

      <section className="py-20 lg:py-28">
        <Wrap>
          <h2 className="ru-h2 max-w-[24ch] text-ru-navy">Conferences, events and writing.</h2>
          <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {conferences.length > 0 && (
              <div id="conferences" className="flex flex-col md:col-span-2 lg:col-span-1">
                <ul className="grid gap-px bg-ru-line md:grid-cols-2 lg:grid-cols-1">
                  {conferences.slice(0, 2).map((item) => (
                    <li key={item.id} className="bg-white pb-5 lg:[&:not(:first-child)]:pt-5">
                      <Link href={`/international-conferences#${item.slug}`} className="group grid grid-cols-[7.5rem_1fr] gap-5">
                        <Poster src={item.image} alt="" sizes="130px" className="aspect-square [&_img]:p-1.5" />
                        <span>
                          <span className="font-semibold leading-snug text-ru-navy line-clamp-4">{item.title}</span>
                          <span className="mt-1.5 text-[0.875rem] leading-snug text-ru-muted line-clamp-3">
                            {oneLine(item.description)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <MoreLink href="/international-conferences" className="mt-3 self-start text-ru-navy">
                  All conferences
                </MoreLink>
              </div>
            )}

            <div className="flex flex-col">
              <div className="ru-dark relative aspect-[16/10] overflow-hidden bg-ru-navy">
                <HeroFilm
                  film="calendar"
                  lazy
                  className="inset-0 object-cover object-right"
                  buttonClassName="bottom-3 left-3 sm:left-3 lg:bottom-3 lg:left-3"
                />
              </div>
              <h3 className="ru-h3 mt-5 text-ru-navy">Events</h3>
              {events.length > 0 ? (
                <ul className="mt-2 divide-y divide-ru-line">
                  {events.slice(0, 3).map((event) => (
                    <li key={event.id}>
                      <Link href={`/event/${event.slug}`} className="group block py-3.5">
                        <span className="block text-[0.9375rem] text-ru-gold-ink">
                          {[formatDate(event.startDate), event.location].filter(Boolean).join(", ")}
                        </span>
                        <span className="ru-hoverline font-semibold leading-snug text-ru-navy">{event.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-ru-muted">
                  No events are scheduled right now. New dates appear here as soon as they are set.
                </p>
              )}
              <MoreLink href="/event" className="mt-3 self-start text-ru-navy">
                Events page
              </MoreLink>
            </div>

            {post && (
              <div className="flex flex-col">
                <Link href={`/blog/${post.slug}`} className="group block">
                  {post.image && (
                    <span className="relative mb-5 block aspect-[16/10] overflow-hidden bg-[#dbe6f3]">
                      <Image
                        src={post.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 92vw, 420px"
                        className="object-contain transition-transform duration-700 ease-ru group-hover:scale-[1.025]"
                      />
                    </span>
                  )}
                  <span className="ru-h3 text-ru-navy">
                    <span className="ru-hoverline">{post.title}</span>
                  </span>
                  <span className="mt-2 text-ru-muted line-clamp-3">{post.excerpt}</span>
                  <span className="mt-2 block text-[0.875rem] text-ru-muted">
                    {[post.author, formatDate(post.date)].filter(Boolean).join(", ")}
                  </span>
                </Link>
                <MoreLink href="/blog" className="mt-3 self-start text-ru-navy">
                  All articles
                </MoreLink>
              </div>
            )}
          </div>
        </Wrap>
      </section>
    </>
  );
}
