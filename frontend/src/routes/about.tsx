import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMeta, canonical, jsonLd, faqSchema } from "@/lib/seo";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { images } from "@/data/images";
import { PageHero } from "@/components/ui/page";
import { ContactBand } from "@/components/ui/contact-band";
import { Figure } from "@/components/ui/section";
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";

// Copy, heading levels (H1–H6), SEO title/description and keywords come from the
// SEO brief (ShriGrandFarmStay.pdf, "ABOUT : ABOUT THE PROPERTY").
const aboutFaq = [
  {
    id: "location",
    question: "Where is Shri Grand Farm Stay located?",
    answer:
      "Shri Grand Farm Stay is located in Vempally, Mancherial, Telangana, near the Vempally Municipality Office.",
  },
  {
    id: "check-in-out",
    question: "What are the check-in and check-out times?",
    answer: "Check-in is at 12:00 PM, and check-out is at 10:00 AM.",
  },
  {
    id: "confirm-booking",
    question: "How do I confirm my booking?",
    answer:
      "Contact our team to discuss your dates and requirements. A 25% advance payment is required to hold the booking.",
  },
  {
    id: "group-size",
    question: "Is there a fixed group size limit?",
    answer:
      "Please contact our team with your expected group size so we can discuss the arrangements.",
  },
  {
    id: "cancellation",
    question: "What is the cancellation policy?",
    answer:
      "Please contact our team for the applicable cancellation terms before confirming your booking.",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta({
      title: "About Shri Grand Farm Stay | Private Farm Stay in Mancherial",
      description:
        "Discover Shri Grand Farm Stay in Vempally, Mancherial. Explore its private setting, pool, lawn, rooms and spaces for stays and celebrations.",
      path: "/about",
      keywords: [
        "Private Farm Stay in Mancherial",
        "Farm Stay in Vempally",
        "Private Farmhouse in Mancherial",
        "Farm Stay in Telangana",
        "Celebration Venue in Mancherial",
      ],
    }),
    links: [
      ...canonical("/about"),
      // PageHero's image is the LCP element on this page.
      { rel: "preload", as: "image", href: images.aerial, fetchPriority: "high" },
    ],
    scripts: jsonLd(faqSchema(aboutFaq)),
  }),
  component: AboutPage,
});

const properties = [
  {
    title: "Swimming Pool",
    image: images.pool,
    body: "Enjoy relaxed afternoons and refreshing moments at the swimming pool. It adds a recreational option for guests during their visit.",
  },
  {
    title: "Open Lawn",
    image: images.lawn,
    body: "The open lawn provides space for outdoor gatherings, ceremonies and evening celebrations. It offers a flexible setting for different occasions.",
  },
  {
    title: "Air-Conditioned Rooms",
    image: images.room,
    body: "The property has air-conditioned rooms for guests planning a comfortable stay. Room details can be discussed while planning your booking.",
  },
  {
    title: "Indoor Party Hall",
    image: images.hall,
    body: "The indoor party hall provides a dedicated space for celebrations, functions and group gatherings. It offers an indoor option alongside the property's outdoor spaces.",
  },
  {
    title: "Garden",
    image: images.garden,
    body: "The garden areas add greenery and an open atmosphere to the property. They also provide a pleasant setting to spend time outdoors.",
  },
  {
    title: "Dining Area",
    image: images.dining,
    body: "The dining area brings family members, friends and colleagues together over meals. Catering arrangements can be discussed during the booking process.",
  },
  {
    title: "Campfire Area",
    image: images.campfire,
    body: "The campfire setting offers an outdoor space for relaxed conversations and time together under the open sky.",
  },
];

const experiences = [
  {
    title: "Stays and Family Time",
    slug: "stays-family",
    body: "Spend quality time with family through a private stay, weekend getaway or day visit.",
  },
  {
    title: "Private Celebrations",
    slug: "celebrations",
    body: "Plan birthdays, family gatherings, send-offs and other special occasions in an indoor or outdoor setting.",
  },
  {
    title: "Weddings and Pre-Wedding Functions",
    slug: "weddings",
    body: "Explore spaces for wedding ceremonies, functions and pre-wedding shoots.",
  },
  {
    title: "Corporate and Team Outings",
    slug: "corporate-outings",
    body: "Bring colleagues together for team outings, group activities and corporate offsites.",
  },
];

const approach = [
  {
    title: "Hospitality",
    body: "We believe every visit should feel personal. Our team discusses booking requirements and arrangements with guests.",
  },
  {
    title: "Celebrations",
    body: "From family occasions to group functions, the property offers indoor and outdoor spaces for different celebrations.",
  },
  {
    title: "Nature",
    body: "Garden areas and open spaces bring a refreshing outdoor setting to your time at the property.",
  },
  {
    title: "Togetherness",
    body: "The property is designed for families, friends and teams to spend time together and create meaningful memories.",
  },
];

const body = "text-[0.98rem] leading-relaxed text-muted-foreground";
const linkClass = "text-primary underline underline-offset-4 transition-colors hover:text-accent";

/** SplitBlock layout (image + text, optionally reversed) with a configurable heading level and multiple paragraphs. */
function Split({
  as: Heading = "h2",
  title,
  paragraphs,
  image,
  imageAlt,
  reverse = false,
}: {
  as?: "h2" | "h3";
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <Figure
        src={image}
        alt={imageAlt}
        ratio="4/3"
        className={reverse ? "md:order-2" : undefined}
      />
      <div>
        <Heading className="display-lg text-balance">
          {title}
        </Heading>
        {paragraphs.map((p) => (
          <p key={p} className={`mt-5 ${body}`}>
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the property"
        title="About Shri Grand Farm Stay – A Private Farm Stay in Mancherial"
        image={images.aerial}
        imageAlt="Aerial view of Shri Grand Farm Stay with lawns, garden and swimming pool in Vempally, Mancherial"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "About", to: "/about" },
        ]}
      />

      <section className="section-y">
        <div className="shell grid gap-12 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
          <img
            src="/img/logo/logo.png"
            alt="Shri Grand Farm Stay crest"
            width={320}
            height={320}
            className="mx-auto h-auto w-52 max-w-full md:mx-0 md:w-64"
          />
          <div className="max-w-2xl">
            <h2 className="display-xl text-balance">The Place Behind the Moments</h2>
            <p className={`mt-5 ${body}`}>
              Some moments deserve more than an ordinary setting. Shri Grand Farm Stay is a private
              farm stay in Vempally, Mancherial, Telangana, created for families, friends and teams
              to spend meaningful time together.
            </p>
            <p className={`mt-4 ${body}`}>
              Whether you are planning a family getaway, birthday celebration, wedding function or
              corporate outing, the property offers spaces for different occasions. You can enjoy
              the setting for a day or plan a weekend stay.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-secondary/50">
        <div className="shell">
          <Split
            title="A Setting That Lifts the Occasion"
            paragraphs={[
              "Located in Vempally, Shri Grand Farm Stay brings together open outdoor spaces and indoor facilities in one private property.",
              "The property features a swimming pool, open lawn, indoor party hall, air-conditioned rooms, dining area and garden spaces. These areas offer different ways to enjoy your time together.",
              "Instead of limiting your plans to a conventional banquet setting, you can explore an environment with both indoor and outdoor spaces. Families, couples and groups can plan their visit around the occasion they have in mind.",
            ]}
            image={images.lawn}
            imageAlt="Open lawn and outdoor spaces at Shri Grand Farm Stay"
          />
        </div>
      </section>

      <section className="pb-[clamp(4rem,9vw,8.5rem)] pt-[clamp(4rem,9vw,8.5rem)]">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 className="display-xl text-balance">Explore the Property</h2>
            <p className={`mt-5 ${body}`}>
              Every space has something different to offer. Together, they create a setting for
              stays, gatherings and celebrations.
            </p>
          </div>
          <div className="mt-16 space-y-16 md:space-y-20">
            {properties.map((p, i) => (
              <Split
                key={p.title}
                as="h3"
                title={p.title}
                paragraphs={[p.body]}
                image={p.image}
                imageAlt={`${p.title} at Shri Grand Farm Stay`}
                reverse={i % 2 === 1}
              />
            ))}
          </div>
          <h4 className="mt-14 text-[1rem] font-semibold">
            <Link to="/facilities" className={`${linkClass} inline-flex items-center gap-2`}>
              Explore the full details on our Facilities page
              <span aria-hidden>→</span>
            </Link>
          </h4>
        </div>
      </section>

      <section className="section-y bg-secondary/50">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 className="display-xl text-balance">A Place for Different Experiences</h2>
            <p className={`mt-5 ${body}`}>
              Every group visits with a different plan. Shri Grand Farm Stay offers a setting for
              several types of experiences.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((e) => (
              <Link
                key={e.slug}
                to="/experiences/$slug"
                params={{ slug: e.slug }}
                className="group border-t border-border pt-6 transition-colors hover:border-primary"
              >
                <h3 className="display-lg transition-colors group-hover:text-primary">
                  {e.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="shell space-y-20">
          <Split
            title="Planned Around Your Occasion"
            paragraphs={[
              "Every booking is discussed with our team so the arrangements match your plans. You can discuss your preferred dates, group size, catering requirements and the spaces you would like to use.",
              "Our check-in time is 12:00 PM, and check-out time is 10:00 AM. A 25% advance payment is required to hold a booking. Advance payment can be made online or offline.",
              "For availability and booking details, contact our team directly.",
            ]}
            image={images.dining}
            imageAlt="Dining area set for a group meal at Shri Grand Farm Stay"
          />
        </div>
      </section>

      <section className="section-y bg-secondary/50">
        <div className="shell">
          <h2 className="display-xl max-w-2xl text-balance">Our Approach to Every Visit</h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((v) => (
              <div key={v.title} className="border-t border-border pt-6">
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-primary">
                  {v.title}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="shell max-w-3xl">
          <h3 className="display-xl text-balance">Frequently Asked Questions</h3>
          <Accordion type="single" collapsible className="mt-10">
            {aboutFaq.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionPrimitive.Header asChild>
                  <h5 className="flex">
                    <AccordionPrimitive.Trigger className="flex flex-1 cursor-pointer items-center justify-between py-4 text-left text-sm font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180">
                      {item.question}
                      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
                    </AccordionPrimitive.Trigger>
                  </h5>
                </AccordionPrimitive.Header>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ContactBand
        title="Plan Your Visit to Shri Grand Farm Stay"
        body="Looking for a private farm stay in Mancherial for your next family getaway or celebration? Explore the property and discuss your plans with our team."
        whatsappMessage="Hi, I would like to enquire about Shri Grand Farm Stay."
        context="about_cta"
      />
    </>
  );
}
