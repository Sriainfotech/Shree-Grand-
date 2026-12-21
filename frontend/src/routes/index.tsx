import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { pageMeta, canonical, jsonLd, lodgingSchema, faqSchema } from "@/lib/seo";
import { responsive } from "@/lib/img";
import { site, whatsappMessages } from "@/config/site";
import { images } from "@/data/images";
import { galleryItems } from "@/data/gallery";
import { experienceCategories } from "@/data/experience-categories";
import { ActionLink, WhatsAppButton } from "@/components/ui/actions";
import { Figure, SectionHeader } from "@/components/ui/section";
import { MapLink } from "@/components/ui/MapLink";
import { FaqPreview, homeFaqItems } from "@/components/home/FaqPreview";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { PropertyStripScroll } from "@/components/home/PropertyStripScroll";

// Copy for this page comes from the digital-marketing brief (ShriGrandFarmStay.pdf,
// updated Home page section). Heading levels: H1 title, H2 sections, H3 items.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta({
      title: "Farm Stay in Mancherial & Celebrations | ShriGrand",
      description:
        "Discover Shri Grand Farm Stay in Vempally, Mancherial—a private venue for family stays, celebrations, and weddings.",
      path: "/",
      keywords: [
        "Farm Stay in Mancherial",
        "Private Farm Stay in Mancherial",
        "Farmhouse in Mancherial",
        "Weekend Getaway in Mancherial",
        "Wedding Venue in Mancherial",
        "Birthday Celebration Venue",
        "Corporate Outing Venue",
      ],
    }).concat([
      { name: "google-site-verification", content: "VkMNJ988R5-_tkkg9O--Q4BTqgmnOp-PoA1Z8dPlh6w" },
    ]),
    links: [
      ...canonical("/"),
      // The hero's first slide is the LCP element.
      { rel: "preload", as: "image", href: images.hero, fetchPriority: "high" },
    ],
    scripts: [...jsonLd(lodgingSchema()), ...jsonLd(faqSchema(homeFaqItems))],
  }),
  component: HomePage,
});

const reasons = [
  ["One Private Property", "Enjoy the property with your group without sharing it with unrelated bookings."],
  [
    "Spaces for Different Occasions",
    "Bring together a swimming pool, open lawn, party hall, garden and comfortable rooms in one place.",
  ],
  [
    "Stay and Celebrate Together",
    "Enjoy overnight stays, family outings, birthdays, wedding functions and corporate gatherings at the same venue.",
  ],
  [
    "A Break from Everyday Routine",
    "Spend time outdoors, enjoy the open surroundings and create special moments with the people who matter.",
  ],
  [
    "Arrangements Based on Your Needs",
    "Discuss your dates, group size and occasion with our team to understand suitable packages and arrangements.",
  ],
] as const;

const occasions = [
  {
    title: "Family Stays",
    body: "Enjoy quality time with your family in a private farmhouse setting. Relax, spend time outdoors and enjoy a break from your usual routine.",
    slug: "stays-family",
  },
  {
    title: "Birthdays and Private Celebrations",
    body: "Celebrate birthdays and special occasions with your favourite people. Discuss your event requirements and arrangements with our team.",
    slug: "celebrations",
  },
  {
    title: "Weddings and Pre-Wedding Events",
    body: "Explore the indoor and outdoor spaces for wedding-related functions and pre-wedding celebrations.",
    slug: "weddings",
  },
  {
    title: "Corporate and Team Outings",
    body: "Bring your colleagues together for an outing, team activity or informal gathering in a different setting.",
    slug: "corporate-outings",
  },
];

const packageList = [
  "Stay Packages",
  "Day Out Packages",
  "Event Packages",
  "Wedding Packages",
  "Corporate Packages",
  "Seasonal Packages",
];

const steps = [
  ["Share Your Requirements", "Tell us your preferred dates, group size and occasion."],
  ["Discuss the Package", "Our team will help you understand the available options and pricing."],
  ["Confirm Your Booking", "A 25% advance is required to confirm your booking."],
  ["Make the Payment", "The advance can be paid online or offline."],
  ["Finalise Your Plans", "Discuss the remaining arrangements with our team."],
] as const;

const bodyText = "mt-6 max-w-md text-[0.98rem] leading-relaxed text-muted-foreground";

const heroTitle = "Farm Stay in Mancherial – A Place to Stay, Relax and Celebrate";

function HomePage() {
  const galleryPreview = galleryItems.slice(0, 6);
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-dvh items-end overflow-hidden bg-ink">
        <HeroCarousel />
        <div aria-hidden className="absolute inset-0 -z-10 overlay-scrim" />

        {/* pointer-events-none so the carousel's arrows/dots (positioned
            behind this block in the DOM) stay clickable through it; the
            interactive controls below opt back in with pointer-events-auto. */}
        <div className="shell pointer-events-none w-full pb-16 pt-36 text-primary-foreground sm:pb-24">
          <p className="reveal text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-primary-foreground/75" style={{ animationDelay: "0ms" }}>
            {site.nameUpper}
          </p>
          <h1 className="display-hero mt-6 max-w-4xl text-balance" aria-label={heroTitle.replace(" – ", " ")}>
            {heroTitle.split(" – ").map((line, li) => (
              <span key={li} aria-hidden className="block">
                {line.split(" ").map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em]">
                    <span className="hero-word" style={{ animationDelay: `${150 + (li * 5 + i) * 70}ms` }}>
                      {w}
                    </span>
                    {" "}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div aria-hidden className="hero-rule mt-6 h-px w-24 bg-accent" style={{ animationDelay: "850ms" }} />
          <p className="reveal mt-7 max-w-xl text-[1rem] leading-relaxed text-primary-foreground/85" style={{ animationDelay: "1000ms" }}>
            Looking for a <strong>farm stay in Mancherial</strong> for a family getaway or special
            occasion? Welcome to Shri Grand Farm Stay in Vempally, Telangana.
          </p>
          <p className="reveal mt-4 max-w-xl text-[1rem] leading-relaxed text-primary-foreground/85" style={{ animationDelay: "1150ms" }}>
            Enjoy time with family, friends or colleagues in a private setting with comfortable
            rooms, a swimming pool, open lawn and party hall.
          </p>
          <p className="reveal mt-4 max-w-xl text-[1rem] leading-relaxed text-primary-foreground/85" style={{ animationDelay: "1300ms" }}>
            Whether it is a weekend stay, birthday celebration, wedding function or team outing,
            Shri Grand offers a place to bring everyone together.
          </p>
          <div className="reveal pointer-events-auto mt-10 flex flex-wrap gap-4" style={{ animationDelay: "1450ms" }}>
            <ActionLink to="/about" variant="gold">
              Explore the Property
            </ActionLink>
            <ActionLink to="/booking" variant="ghostLight">
              Book Your Stay
            </ActionLink>
          </div>
          <MapLink className="reveal [animation-delay:1600ms] pointer-events-auto mt-12 flex w-fit cursor-pointer items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-primary-foreground/70 transition-colors hover:text-primary-foreground">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
            Location: Vempally, Mancherial, Telangana.
          </MapLink>
        </div>
      </section>

      {/* WHY CHOOSE — heading, intro and cards on the left; photo on the right spanning the same height */}
      <section className="section-y">
        <div className="shell grid items-stretch gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <h2 className="display-xl text-balance">
              Why Choose Shri Grand Farm Stay in Mancherial?
            </h2>
            <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-muted-foreground">
              Choosing the right place makes every gathering more enjoyable. At Shri Grand Farm
              Stay, you get a private setting where your family, friends or colleagues can spend
              quality time together.
            </p>
            <div className="mt-6 grid auto-rows-fr gap-2.5 sm:grid-cols-2">
              {reasons.map(([title, body]) => (
                <div
                  key={title}
                  className="rounded-sm border border-border bg-card px-3.5 py-3 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <h3 className="font-display text-[1.02rem] font-semibold leading-tight text-primary">
                    {title}
                  </h3>
                  <p className="mt-1 text-[0.78rem] leading-snug text-muted-foreground">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
            <img
              src={images.aerial}
              {...responsive(images.aerial, "(min-width: 1024px) 45vw, 100vw")}
              alt="Aerial view of open lawns, garden and a pool at a countryside property"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover img-zoom"
            />
          </div>
        </div>
      </section>

      {/* SPACES — scroll-linked sticky gallery */}
      <PropertyStripScroll />

      {/* OCCASIONS — original image-card layout */}
      <section className="section-y">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 className="display-xl text-balance">Something Special for Every Occasion</h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">
              Planning a quiet family getaway or a celebration with a group? Explore the
              experiences available at Shri Grand.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {occasions.map((o) => {
              const cat = experienceCategories.find((c) => c.slug === o.slug);
              return (
                <Link
                  key={o.slug}
                  to="/experiences/$slug"
                  params={{ slug: o.slug }}
                  className="group relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden bg-ink p-7 text-primary-foreground"
                >
                  <img
                    src={images[cat?.image ?? "hall"]}
                    {...responsive(images[cat?.image ?? "hall"], "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw")}
                    alt={o.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90 transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 card-scrim" />
                  <h3 className="display-lg">{o.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
                    {o.body}
                  </p>
                </Link>
              );
            })}
          </div>
          <div className="mt-12">
            <ActionLink to="/experiences" variant="outline">
              Explore Our Experiences
            </ActionLink>
          </div>
        </div>
      </section>

      {/* SECTION 7 — GALLERY PREVIEW */}
      <section className="section-y bg-secondary/50">
        <div className="shell">
          <SectionHeader
            eyebrow="Gallery"
            title="A look around"
            intro="Property, rooms, pool, events and the outdoors."
          />
          <div className="mt-12 grid auto-rows-[10rem] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[12rem]">
            {galleryPreview.map((item, i) => (
              <Link
                key={item.id}
                to="/gallery"
                className={
                  i === 0
                    ? "col-span-2 row-span-2 overflow-hidden"
                    : i === 3
                      ? "col-span-2 overflow-hidden"
                      : "overflow-hidden"
                }
              >
                <img
                  src={images[item.image]}
                  {...responsive(images[item.image], "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover img-zoom"
                />
              </Link>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <ActionLink to="/gallery" variant="outline">
              View full gallery
            </ActionLink>
          </div>
        </div>
      </section>

      {/* PACKAGES — original bordered grid */}
      <section className="section-y">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 className="display-xl text-balance">Packages Designed Around Your Plans</h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">
              Every group has different needs. That's why we discuss packages based on your
              occasion, dates and group requirements. Choose from:
            </p>
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {packageList.map((label) => (
              <li key={label} className="bg-card">
                <Link
                  to="/packages"
                  className="group flex h-full items-center justify-between gap-4 px-7 py-10 transition-colors duration-300 hover:bg-secondary"
                >
                  <span className="display-lg">{label}</span>
                  <span
                    aria-hidden
                    className="text-xl text-accent transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-semibold">Package prices are available on request.</p>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
            Contact our team to discuss your plans and find a suitable arrangement.
          </p>
          <div className="mt-10">
            <ActionLink to="/packages">View Packages</ActionLink>
          </div>
        </div>
      </section>

      {/* PLAN YOUR VISIT */}
      <section className="section-y bg-secondary/50">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 className="display-xl text-balance">Plan Your Visit</h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">
              Planning your visit is simple.
            </p>
          </div>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([title, desc], i) => (
              <li key={title} className="border-t border-border pt-6">
                <span className="text-[0.85rem] font-semibold tracking-[0.22em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h5 className="mt-3 text-[1.1rem] font-semibold leading-snug text-primary">
                  {title}
                </h5>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqPreview />

      {/* VISIT / LOCATION — original two-column layout */}
      <section className="section-y bg-secondary/50">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display-xl text-balance">
              Visit Shri Grand Farm Stay in Vempally, Mancherial
            </h2>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-muted-foreground">
              Make time for the people who matter and enjoy a different kind of getaway.
            </p>
            <h5 className="mt-6 font-sans text-[0.95rem] font-semibold text-foreground">
              Shri Grand Farm Stay
            </h5>
            <address className="mt-1 text-[0.95rem] not-italic leading-relaxed text-muted-foreground">
              {site.location.village}, {site.location.city}
              <br />
              {site.location.state}, India
              <br />
              Landmark: {site.location.landmark}.
            </address>
            <h6 className="mt-6 font-sans text-[0.95rem] font-semibold text-foreground">
              Contact details:
            </h6>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
              Phone / WhatsApp: {site.contact.phoneDisplay}
              <br />
              Email: {site.contact.email}
              <br />
              Instagram: @{site.social.instagram}
            </p>
            <p className="mt-6 text-[0.98rem] leading-relaxed text-muted-foreground">
              Have a plan in mind? Get in touch with our team to check availability and discuss your
              visit.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ActionLink to="/booking" variant="solid">
                Book Your Stay
              </ActionLink>
              <WhatsAppButton
                label="Chat on WhatsApp"
                message={whatsappMessages.general}
                context="home_visit"
              />
              <MapLink className="group inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-current px-7 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground">
                Get Directions
              </MapLink>
            </div>
          </div>
          <div className="min-h-[20rem] overflow-hidden border border-border bg-card">
            <iframe
              title="Shri Grand Farmstay location on Google Maps"
              src={site.location.embedUrl}
              className="h-full min-h-[24rem] w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-12 text-center text-primary-foreground">
        <p className="shell display-lg text-balance font-semibold">
          Shri Grand Farm Stay – A Perfect Place for Celebrations.
        </p>
      </section>
    </>
  );
}
