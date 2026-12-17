import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pageMeta, canonical, jsonLd, faqSchema } from "@/lib/seo";
import { images } from "@/data/images";
import { PageHero, CtaBand } from "@/components/ui/page";
import { SectionHeader, InfoNote } from "@/components/ui/section";
import { ActionLink, WhatsAppButton } from "@/components/ui/actions";
import { PRICE_ON_REQUEST } from "@/config/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Copy, heading levels (H1–H5) and SEO fields follow the digital-marketing
// brief (ShriGrandFarmStay.pdf, "PACKAGES").
const waPackages = "Hi, I would like to know more about the packages at Shri Grand Farm Stay.";

const faqs = [
  {
    question: "Why are package prices not listed on the website?",
    answer:
      "We do not currently have a published fixed price list. Prices depend on your dates, group size, occasion and selected requirements. Contact our team for a package and price confirmation.",
  },
  {
    question: "Can I combine a stay with an event?",
    answer:
      "You can enquire about combining an overnight stay with a celebration or event. Share your dates and requirements so our team can confirm availability and suitable arrangements.",
  },
  {
    question: "Is catering included in a package?",
    answer:
      "Catering arrangements can be discussed during booking. The available options and any applicable charges will be confirmed with your package details.",
  },
  {
    question: "How much advance payment is required to confirm a booking?",
    answer:
      "A 25% advance payment is required to hold your booking after the package and arrangements are finalised. Payment can be made online or offline.",
  },
  {
    question: "How can I enquire about a package?",
    answer:
      "Share your preferred date, group size and occasion through our booking page or WhatsApp. Our team will discuss availability, package details and pricing.",
  },
];

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: pageMeta({
      title: "Farm Stay Packages in Mancherial | Shri Grand",
      description:
        "Explore stay, day outing, birthday, wedding and corporate packages at Shri Grand Farm Stay in Vempally, Mancherial. Prices on request.",
      path: "/packages",
      keywords: [
        "Farm Stay Packages in Mancherial",
        "Day Outing Packages in Mancherial",
        "Farmhouse Packages in Mancherial",
        "Birthday Party Packages in Mancherial",
        "Wedding Packages in Mancherial",
        "Corporate Outing Packages",
        "Weekend Getaway Packages",
        "Private Farm Stay Packages",
      ],
    }),
    links: [
      ...canonical("/packages"),
      // PageHero's image is the LCP element on this page.
      { rel: "preload", as: "image", href: images.hall, fetchPriority: "high" },
    ],
    scripts: jsonLd(faqSchema(faqs)),
  }),
  component: PackagesPage,
});

type ExploreTo = { slug: "stays-family" | "celebrations" | "weddings" | "corporate-outings" };

type PackageCategory = {
  title: string;
  /** Heading level of the card title (PDF tagging); sub-headings follow. */
  level: 2 | 3;
  intro: string[];
  listHeading: string;
  bullets: string[];
  closing: string;
  explore: ExploreTo;
  exploreLabel: string;
};

const categories: PackageCategory[] = [
  {
    title: "Stay Packages",
    level: 3,
    intro: [
      "Enjoy an overnight stay with family, friends or your group at Shri Grand Farm Stay.",
      "Stay packages can be planned around the AC rooms, swimming pool and dining facilities.",
    ],
    listHeading: "Available formats:",
    bullets: [
      "Room-only options.",
      "Room-with-meals options.",
      "Group and multi-room stays on request.",
      "Check-in: 12:00 PM.",
      "Check-out: 10:00 AM.",
    ],
    closing: "Package availability and inclusions are confirmed during enquiry.",
    explore: { slug: "stays-family" },
    exploreLabel: "Stay & Family Time",
  },
  {
    title: "Day-Outing Packages",
    level: 2,
    intro: [
      "Spend the day with family, friends or a group without an overnight stay.",
      "Enjoy the outdoor spaces and facilities, including the swimming pool, lawn, dining area and children's play area.",
    ],
    listHeading: "Available formats:",
    bullets: [
      "Half-day and full-day options.",
      "Suitable for families, friend groups and students.",
      "Catering arrangements discussed during booking.",
    ],
    closing: "Timings, inclusions and availability are confirmed for your selected date.",
    explore: { slug: "stays-family" },
    exploreLabel: "Day-Out Experience",
  },
  {
    title: "Birthday and Private Celebration Packages",
    level: 2,
    intro: [
      "Celebrate birthdays, anniversaries, reunions and other special occasions in a private setting.",
      "Choose between the indoor party hall and open lawn based on your event requirements.",
    ],
    listHeading: "Package arrangements can include:",
    bullets: [
      "Indoor hall or open lawn formats.",
      "Dining and on-site parking.",
      "Access to the children's play area.",
      "Décor and catering arrangements on request.",
    ],
    closing:
      "Discuss your occasion and requirements with our team to confirm the available arrangements.",
    explore: { slug: "celebrations" },
    exploreLabel: "Birthday & Celebrations",
  },
  {
    title: "Wedding Packages",
    level: 2,
    intro: [
      "Bring wedding ceremonies, functions and family stays together at one private property.",
      "The lawn can be used for outdoor ceremonies, while the party hall provides an indoor space for functions. Rooms are available for family stays, subject to confirmation.",
    ],
    listHeading: "Package arrangements can include:",
    bullets: [
      "Lawn ceremonies and indoor hall functions.",
      "Room arrangements for family members.",
      "Dining arrangements.",
      "Coordination with your wedding planner.",
    ],
    closing:
      "Share your wedding dates and requirements with our team to discuss the available options.",
    explore: { slug: "weddings" },
    exploreLabel: "Wedding Experience",
  },
  {
    title: "Corporate and Team Outing Packages",
    level: 2,
    intro: [
      "Plan a corporate offsite, team day or workplace celebration away from the usual office setting.",
      "The indoor hall can support planned sessions, while the lawn provides space for group activities. Wi-Fi and generator backup are also available at the property.",
    ],
    listHeading: "Available formats to discuss:",
    bullets: [
      "Half-day corporate sessions.",
      "Full-day team outings.",
      "Residential corporate formats.",
      "Hall sessions and outdoor activities.",
    ],
    closing: "The final schedule, facilities and inclusions are confirmed during booking.",
    explore: { slug: "corporate-outings" },
    exploreLabel: "Corporate & Team Outings",
  },
  {
    title: "Seasonal Packages",
    level: 2,
    intro: [
      "Explore weekend and seasonal formats as they become available at Shri Grand Farm Stay.",
      "These packages may be planned around weekends, festive occasions and seasonal experiences.",
    ],
    listHeading: "You can enquire about:",
    bullets: [
      "Weekend getaway formats for couples and friends.",
      "Festive-season packages.",
      "Special offers announced by the property.",
      "Availability for your preferred dates.",
    ],
    closing: "Contact our team to ask about currently available seasonal packages.",
    explore: { slug: "stays-family" },
    exploreLabel: "Weekend Getaway",
  },
];

function PackageCard({ category }: { category: PackageCategory }) {
  const Title = category.level === 3 ? "h3" : "h2";
  const Sub = category.level === 3 ? "h4" : "h3";
  const Meta = category.level === 3 ? "h5" : "h4";
  return (
    <article className="flex flex-col border border-border bg-card p-8">
      <Title className="display-lg font-display">{category.title}</Title>
      {category.intro.map((p) => (
        <p key={p} className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {p}
        </p>
      ))}
      <Sub className="mt-6 font-sans text-sm font-semibold tracking-normal">{category.listHeading}</Sub>
      <ul className="mt-3 space-y-2">
        {category.bullets.map((b) => (
          <li
            key={b}
            className="border-t border-border pt-2 text-[0.82rem] leading-relaxed text-muted-foreground first:border-t-0 first:pt-0"
          >
            {b}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{category.closing}</p>
      <div className="mt-8 flex flex-1 items-end justify-between gap-4">
        <Meta className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em]">
          {PRICE_ON_REQUEST}
        </Meta>
        <Meta className="font-sans">
          <Link
            to="/experiences/$slug"
            params={category.explore}
            className="group inline-flex items-center gap-1.5 border-b border-accent pb-1 text-[0.64rem] font-semibold uppercase tracking-[0.22em] transition-colors hover:text-primary hover:border-primary"
          >
            Explore {category.exploreLabel}
            <ArrowRight
              className="h-3 w-3 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Meta>
      </div>
    </article>
  );
}

function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Packages"
        title="Farm Stay Packages in Mancherial – A Format for Every Occasion"
        intro="A format for every occasion."
        image={images.hall}
        imageAlt="Party hall set up for a celebration"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Packages", to: "/packages" },
        ]}
      />

      <section className="section-y">
        <div className="shell">
          <div className="max-w-2xl space-y-5 text-[0.98rem] leading-relaxed text-muted-foreground">
            <p>
              Shri Grand Farm Stay offers stay, day outing, celebration, wedding and corporate
              packages in Vempally, Mancherial. Each package is planned around your occasion,
              preferred dates and group requirements.
            </p>
            <p>
              Whether you are planning a family getaway, a birthday celebration or a corporate
              outing, our team can help you explore the available options.
            </p>
          </div>

          <SectionHeader
            className="mt-14"
            title="Every Package, Priced on Request"
            intro="We do not currently publish a fixed price list. Package prices depend on your dates, group size, selected facilities and requirements."
          />
          <p className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-muted-foreground">
            Share your plans with our team. We will discuss the suitable package, inclusions and
            final price with you.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <PackageCard key={category.title} category={category} />
            ))}
          </div>

          <div className="mt-14 max-w-3xl">
            <h3 className="display-lg">Package Inclusions and Booking</h3>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">
              Every package is discussed according to the occasion and requirements. Inclusions,
              group arrangements, capacities and final tariffs are confirmed directly with our team.
            </p>
            <InfoNote className="mt-5">
              A 25% advance payment is required to hold a booking once the package and
              arrangements have been finalised. Payment can be made online or offline.
            </InfoNote>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">
              Contact us with your preferred dates and group size to begin planning.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <h4 className="font-sans">
              <ActionLink to="/experiences" variant="outline">
                Explore all experiences
              </ActionLink>
            </h4>
            <h4 className="font-sans">
              <ActionLink to="/booking" variant="outline">
                Make a booking enquiry
              </ActionLink>
            </h4>
            <h4 className="font-sans">
              <WhatsAppButton message={waPackages} context="packages_enquiry" />
            </h4>
          </div>

          <div className="mt-16 max-w-3xl">
            <SectionHeader title="Frequently Asked Questions About Our Packages" />
            <Accordion type="single" collapsible className="mt-10">
              {faqs.map((f, i) => (
                <AccordionItem key={f.question} value={`faq-${i}`}>
                  <AccordionTrigger className="py-5 text-[1.15rem] leading-snug sm:text-[1.25rem]">
                    {f.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[1.02rem] leading-relaxed text-muted-foreground">
                    {f.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell Us the Occasion. We Will Suggest the Package."
        body="Planning a family stay, day outing, birthday, wedding or corporate event? Share your dates and group size with Shri Grand Farm Stay. Our team will help you discuss the suitable package and confirm the price."
        whatsappMessage={waPackages}
        context="packages_cta"
        buttonHeadingLevel={5}
      />
    </>
  );
}
