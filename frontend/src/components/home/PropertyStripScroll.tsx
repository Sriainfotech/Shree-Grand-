import { useEffect, useRef, useState } from "react";
import { images } from "@/data/images";
import { SectionHeader } from "@/components/ui/section";
import { ActionLink } from "@/components/ui/actions";
import { cn } from "@/lib/utils";
import { responsive } from "@/lib/img";

const spaces = [
  {
    key: "pool",
    label: "Swimming Pool",
    src: images.pool,
    alt: "Swimming pool at Shri Grand Farm Stay",
    description: "Enjoy a refreshing break with your group.",
  },
  {
    key: "lawn",
    label: "Open Lawn",
    src: images.lawn,
    alt: "Open lawn at Shri Grand Farm Stay",
    description: "Spend time outdoors, play games or plan gatherings.",
  },
  {
    key: "rooms",
    label: "AC Bedrooms",
    src: images.room,
    alt: "Air-conditioned bedroom at Shri Grand Farm Stay",
    description: "Relax in comfortable rooms during your stay.",
  },
  {
    key: "hall",
    label: "Party Hall",
    src: images.hall,
    alt: "Party hall at Shri Grand Farm Stay",
    description: "A covered space for celebrations and functions.",
  },
  {
    key: "garden",
    label: "Garden and Dining Area",
    src: images.garden,
    alt: "Garden and dining area at Shri Grand Farm Stay",
    description: "Enjoy relaxed moments and meals together.",
  },
  {
    key: "campfire",
    label: "Campfire Area",
    src: images.campfire,
    alt: "Campfire area at Shri Grand Farm Stay",
    description: "Make your evenings more memorable.",
  },
] as const;

/** Sticky scroll-linked property strip: one large image pinned on one side
 * swaps as the visitor scrolls past the list of space names on the other. */
export function PropertyStripScroll() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset["index"]);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        }
      },
      // A thin horizontal band through the vertical middle of the viewport —
      // whichever list item crosses it becomes the active space.
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-y bg-secondary/50">
      <div className="shell">
        <SectionHeader
          title="Explore the Spaces at Shri Grand"
          intro="From outdoor activities to comfortable indoor spaces, the property offers facilities for different occasions."
        />

        <div className="mt-14 grid grid-cols-[minmax(7rem,38%)_1fr] gap-4 sm:grid-cols-2 sm:gap-8 lg:gap-16">
          {/* Outer wrapper carries no height/sticky of its own — left with the
              grid's default stretch alignment, it naturally spans the full
              height of the row (which the tall right-hand list sets). That
              height is exactly what the inner sticky box needs to have room
              to stay pinned while the row scrolls past; sticky applied
              directly on a box sized to its own small content (as this used
              to be) runs out of room to stick within almost immediately. */}
          <div className="relative">
            <div className="sticky top-20 aspect-square overflow-hidden sm:top-28 sm:aspect-[4/3] lg:aspect-auto lg:h-[34rem]">
              {spaces.map((s, i) => (
                <img
                  key={s.key}
                  src={s.src}
                  {...responsive(s.src, "(min-width: 1024px) 50vw, 100vw")}
                  alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          </div>

          <ul className="flex flex-col justify-between gap-10 py-2 sm:gap-16 lg:gap-0">
            {spaces.map((s, i) => (
              <li
                key={s.key}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                className="flex min-h-[45vh] items-center lg:min-h-[55vh]"
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "group w-full border-l pl-4 text-left transition-colors sm:pl-8",
                    i === active
                      ? "border-primary text-primary"
                      : "border-border text-muted-foreground hover:text-primary",
                  )}
                >
                  <span className="text-[0.66rem] tracking-[0.22em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="display-xl mt-3 transition-colors">{s.label}</h4>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <ActionLink to="/facilities">Explore All Facilities</ActionLink>
        </div>
      </div>
    </section>
  );
}
