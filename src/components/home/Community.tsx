import { formatDate } from "@/lib/format";
import type { EventItem, Notice, Post } from "@/lib/types";
import Link from "next/link";
import { MoreLink, Section } from "@/components/ui/primitives";
import Poster from "@/components/ui/Poster";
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
    <Section number="06" name="Community" tone="mist">
      <h2 className="ru-h2 max-w-[24ch] text-ru-navy">Milestones, conferences and news from our members.</h2>

      {achievements.length > 0 && (
        <div id="achievements" className="mt-12 lg:mt-16">
          <Rail label="achievements" heading={<h3 className="ru-h3 text-ru-navy">Achievements</h3>}>
            {achievements.slice(0, 12).map((item) => (
              <li key={item.id} className="group w-[78%] max-w-[20rem] shrink-0 snap-start sm:w-[17.5rem]">
                <Poster src={item.image} alt="" sizes="320px" className="aspect-square bg-white" />
                <p className="mt-4 font-semibold leading-snug text-ru-navy line-clamp-3">{item.title}</p>
                {item.description && (
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ru-muted line-clamp-3">{item.description}</p>
                )}
              </li>
            ))}
          </Rail>
          <MoreLink href="/achievements" className="mt-6 text-ru-navy">
            All achievements
          </MoreLink>
        </div>
      )}

      <div className="mt-20 grid gap-x-14 gap-y-16 lg:mt-28 lg:grid-cols-10">
        {conferences.length > 0 && (
          <div id="conferences" className="lg:col-span-6">
            <h3 className="ru-h3 text-ru-navy">International conferences</h3>
            <ul className="mt-6 border-t-2 border-ru-navy">
              {conferences.slice(0, 3).map((item) => (
                <li
                  key={item.id}
                  className="group grid grid-cols-[6.5rem_1fr] gap-5 border-b border-ru-line py-6 sm:grid-cols-[9rem_1fr] sm:gap-7"
                >
                  <Poster src={item.image} alt="" sizes="150px" className="aspect-square bg-white [&_img]:p-1.5" />
                  <div>
                    <p className="font-semibold leading-snug text-ru-navy">{item.title}</p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ru-muted line-clamp-4">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <MoreLink href="/international-conferences" className="mt-5 text-ru-navy">
              All conferences
            </MoreLink>
          </div>
        )}

        <div className="space-y-14 lg:col-span-4">
          <div>
            <h3 className="ru-h3 text-ru-navy">Events</h3>
            <div className="mt-6 border-t-2 border-ru-navy">
              {events.length > 0 ? (
                <ul>
                  {events.slice(0, 3).map((event) => (
                    <li key={event.id} className="border-b border-ru-line">
                      <Link href={`/event/${event.id}`} className="group block py-5">
                        <span className="block text-[0.9375rem] text-ru-rose-ink">
                          {[formatDate(event.startDate), event.location].filter(Boolean).join(", ")}
                        </span>
                        <span className="ru-hoverline font-semibold leading-snug text-ru-navy">{event.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="border-b border-ru-line py-5 text-ru-muted">
                  No events are scheduled right now. New dates appear here as soon as they are set.
                </p>
              )}
            </div>
            <MoreLink href="/event" className="mt-4 text-ru-navy">
              Events page
            </MoreLink>
          </div>

          {post && (
            <div>
              <h3 className="ru-h3 text-ru-navy">From the blog</h3>
              <Link href={`/blog/${post.id}`} className="group mt-6 block border-t-2 border-ru-navy pt-5">
                <span className="ru-hoverline text-[1.125rem] font-semibold leading-snug text-ru-navy">
                  {post.title}
                </span>
                <span className="mt-2 text-[0.9375rem] leading-relaxed text-ru-muted line-clamp-4">
                  {post.excerpt}
                </span>
                <span className="mt-3 block text-[0.875rem] text-ru-muted">
                  {[post.author, formatDate(post.date)].filter(Boolean).join(", ")}
                </span>
              </Link>
              <MoreLink href="/blog" className="mt-4 text-ru-navy">
                All articles
              </MoreLink>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
