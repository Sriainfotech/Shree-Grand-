import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import * as Icons from "lucide-react";
import { pageMeta, canonical } from "@/lib/seo";
import { images, type ImageKey } from "@/data/images";
import { facilityBySlug } from "@/data/facilities";
import { PageHero } from "@/components/ui/page";
import { ContactBand } from "@/components/ui/contact-band";
import { Figure, Chip } from "@/components/ui/section";
import { ActionLink } from "@/components/ui/actions";

// Copy, heading levels (H1–H6), SEO title/description and keywords come from the
// SEO brief (ShriGrandFarmStay.pdf, "ABOUT: FACILITIES").
export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: pageMeta({
      title: "Farmhouse Facilities in Mancherial | Shri Grand Farm Stay",
      description:
        "Explore 14 facilities at Shri Grand Farm Stay in Vempally, Mancherial, including AC rooms, pool, lawn, party hall, dining, garden and more.",
      path: "/facilities",
      keywords: [
        "Farmhouse Facilities in Mancherial",
        "Farm Stay Facilities in Mancherial",
        "Private Farmhouse Facilities",
        "Swimming Pool Farm Stay",
        "Party Hall in Mancherial",
        "Outdoor Celebration Venue",
        "Farm Stay with AC Rooms",
      ],
    }),
    links: canonical("/facilities"),
  }),
  component: FacilitiesPage,
});

type Group = "stay" | "outdoor" | "celebration" | "dining" | "recreation" | "convenience";

const categories: {
  id: Group;
  label: string;
  heading: string;
  items: { slug: string; name: string; body: string }[];
}[] = [
  {
    id: "stay",
    label: "Stay",
    heading: "Stay Facilities",
    items: [
      {
        slug: "ac-rooms",
        name: "AC Rooms",
        body: "Enjoy a comfortable stay in air-conditioned rooms at Shri Grand Farm Stay. They provide an accommodation option for guests planning a family visit, weekend getaway or celebration.",
      },
      {
        slug: "bedrooms",
        name: "Bedrooms",
        body: "The property has bedrooms for families and groups staying overnight. Contact our team to discuss the available room configuration for your dates.",
      },
    ],
  },
  {
    id: "outdoor",
    label: "Outdoor",
    heading: "Outdoor Facilities",
    items: [
      {
        slug: "lawn-area",
        name: "Lawn Area",
        body: "The open lawn provides space for outdoor gatherings, ceremonies and evening celebrations. It can be included in plans for family functions and special occasions.",
      },
      {
        slug: "campfire",
        name: "Campfire",
        body: "Spend time outdoors around the campfire setting. It offers a relaxed space for conversations and group time under the open sky.",
      },
      {
        slug: "garden",
        name: "Garden",
        body: "The landscaped garden areas bring greenery and an outdoor atmosphere to the property. Guests can enjoy these spaces during their visit.",
      },
    ],
  },
  {
    id: "celebration",
    label: "Celebration",
    heading: "Celebration Facilities",
    items: [
      {
        slug: "party-hall",
        name: "Party Hall",
        body: "The indoor party hall provides a dedicated space for celebrations, functions and gatherings. It can be combined with outdoor spaces when planning a larger occasion.",
      },
    ],
  },
  {
    id: "dining",
    label: "Dining",
    heading: "Dining Facilities",
    items: [
      {
        slug: "dining-area",
        name: "Dining Area",
        body: "The dining area offers a place for meals with family, friends and colleagues. Discuss catering arrangements with our team while planning your booking.",
      },
      {
        slug: "barbecue-area",
        name: "Barbecue Area",
        body: "The dedicated barbecue area offers another option for outdoor dining and evening gatherings. Please contact our team to discuss arrangements.",
      },
    ],
  },
  {
    id: "recreation",
    label: "Recreation",
    heading: "Recreation Facilities",
    items: [
      {
        slug: "swimming-pool",
        name: "Swimming Pool",
        body: "Enjoy relaxed afternoons and unhurried evenings at the swimming pool. It adds a recreational space for guests during their stay or visit.",
      },
      {
        slug: "childrens-play-area",
        name: "Children's Play Area",
        body: "Children have a dedicated play area on the property. It gives younger guests their own space while families spend time together.",
      },
    ],
  },
  {
    id: "convenience",
    label: "Convenience",
    heading: "Convenience Facilities",
    items: [
      {
        slug: "parking",
        name: "Parking",
        body: "On-site parking is available for guests visiting the property. Contact our team if you need details about vehicle arrangements.",
      },
      {
        slug: "wi-fi",
        name: "Wi-Fi",
        body: "Wi-Fi is available on the property for guests who need internet access during their visit.",
      },
      {
        slug: "generator-backup",
        name: "Generator Backup",
        body: "Generator backup is available on the property to support celebrations and guest visits during power interruptions.",
      },
      {
        slug: "security",
        name: "Security",
        body: "Security arrangements are in place on the property to support a comfortable visit.",
      },
    ],
  },
];

const combos = [
  ["Family stays", "Bedrooms, AC rooms, swimming pool and garden."],
  ["Birthdays and celebrations", "Party hall, lawn and dining area."],
  ["Weddings and functions", "Lawn, party hall, dining area and bedrooms."],
  ["Corporate outings", "Indoor and outdoor spaces, dining and accommodation options."],
  ["Weekend getaways", "Rooms, swimming pool, garden and campfire."],
] as const;

const body = "text-[0.98rem] leading-relaxed text-muted-foreground";
const h2 = "display-xl text-balance";

const facilityImageAlt: Partial<Record<ImageKey, string>> = {
  pool: "Stainless-steel pool ladder curving into a kidney-shaped pool with dark blue tile edging and a thatched-roof cabana behind it",
  room: "Vaulted-ceiling bedroom with a cream four-poster bed frame, a grey knit throw and geometric pendant lights hung from the posts",
  lawn: "Adirondack chairs clustered around a small table on a lawn, framed through an arched trellis beneath a blooming frangipani tree",
  hall: "Long banquet table set with white china and lit taper candles in silver candelabras, framed by gold curtains against exposed brick",
  dining:
    "Banquet-style room with a long table of white plates loaded with salads, spring rolls and shot-glass appetizers",
  bbq: "Open-lid barrel-style charcoal grill smoking with ribs and sausages, with raw meat resting on a wooden board nearby",
  parking:
    "Aerial view of a gravel and paved parking lot with several rows of parked cars beside a corrugated-metal building",
  kidsPlay: "Child looking out from the window of a brightly painted train-shaped play structure",
  campfire:
    "Group seated around a stone fire pit at dusk roasting marshmallows, with a string-lit cabin behind them",
  garden:
    "Wheelbarrow loaded with young tomato and pepper seedlings beside a raised flowerbed of purple and yellow blooms",
};

function FacilityIcon({ name }: { name: string }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Dot;
  return <Icon className="h-5 w-5 text-accent" aria-hidden />;
}

function FacilityCard({
  slug,
  name,
  text,
  groupLabel,
  index,
}: {
  slug: string;
  name: string;
  text: string;
  groupLabel: string;
  index: number;
}) {
  const facility = facilityBySlug(slug);
  const icon = facility?.icon ?? "Dot";
  const imageKey = facility?.image as ImageKey | undefined;
  return (
    <article className="group grid gap-8 border-t border-border pt-10 md:grid-cols-2 md:gap-14">
      <div className={index % 2 === 1 ? "md:order-2" : ""}>
        {imageKey ? (
          <Figure
            src={images[imageKey]}
            alt={facilityImageAlt[imageKey] ?? name}
            ratio="4/3"
          />
        ) : (
          <div
            className="flex items-center justify-center border border-dashed border-border bg-secondary/60"
            style={{ aspectRatio: "4/3" }}
          >
            <FacilityIcon name={icon} />
          </div>
        )}
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-3">
          <FacilityIcon name={icon} />
          <span className="text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
            {groupLabel}
          </span>
        </div>
        <h4 className="display-xl mt-5">{name}</h4>
        <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted-foreground">
          {text}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-1.5 border-b border-accent pb-1 text-[0.66rem] font-semibold uppercase tracking-[0.22em] transition-colors hover:text-primary hover:border-primary"
          >
            See in gallery
            <Icons.ArrowRight
              className="h-3 w-3 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
          {facility?.hotspot ? (
            <Link
              to="/explore"
              className="group inline-flex items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
            >
              View in 3D
              <Icons.ArrowRight
                className="h-3 w-3 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function FacilitiesPage() {
  const [group, setGroup] = useState<string>("all");
  const list = group === "all" ? categories : categories.filter((c) => c.id === group);

  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Farmhouse Facilities in Mancherial – Everything on One Property"
        image={images.pool}
        imageAlt="Swimming pool and pergola at Shri Grand Farm Stay in Vempally, Mancherial"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Facilities", to: "/facilities" },
        ]}
      />

      <section className="section-y">
        <div className="shell">
          <div className="max-w-3xl">
            <h2 className={h2}>Explore Every Space at Shri Grand Farm Stay</h2>
            <p className={`mt-6 ${body}`}>
              Looking for farmhouse facilities in Mancherial for a family getaway, celebration or
              group outing? Shri Grand Farm Stay brings 14 facilities together on one private
              property in Vempally, Mancherial, Telangana.
            </p>
            <p className={`mt-4 ${body}`}>
              The property offers spaces for accommodation, outdoor gatherings, celebrations,
              dining, recreation and convenience. You can choose the facilities that suit your
              plans or combine different spaces for one occasion.
            </p>
            <p className={`mt-4 ${body}`}>
              For example, a wedding function may use the lawn, party hall, dining area and
              bedrooms. A relaxed weekend may call for a swimming pool and a comfortable room.
            </p>
          </div>

          <div className="mt-20 max-w-3xl">
            <h2 className={h2}>Explore Facilities by Category</h2>
            <p className={`mt-6 ${body}`}>
              Use the facility categories to find the spaces that match your plans.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2" role="list" aria-label="Facility categories">
            <Chip active={group === "all"} onClick={() => setGroup("all")}>
              All
            </Chip>
            {categories.map((c) => (
              <Chip key={c.id} active={group === c.id} onClick={() => setGroup(c.id)}>
                {c.label}
              </Chip>
            ))}
          </div>
          <p className={`mt-6 ${body}`}>
            You can also{" "}
            <button
              type="button"
              onClick={() => setGroup("all")}
              className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-accent"
            >
              explore all facilities together
            </button>
            .
          </p>

          <div className="mt-14 space-y-16">
            {list.map((cat) => (
              <div key={cat.id}>
                <h3 className="display-xl">{cat.heading}</h3>
                <div className="mt-10 space-y-14">
                  {cat.items.map((item, i) => (
                    <FacilityCard
                      key={item.slug}
                      slug={item.slug}
                      name={item.name}
                      text={item.body}
                      groupLabel={cat.label}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-secondary/50">
        <div className="shell max-w-3xl">
          <h3 className="display-xl text-balance">Combine Facilities for Your Occasion</h3>
          <p className={`mt-6 ${body}`}>
            Different occasions may need different spaces. You can discuss your plans with our team
            and identify the facilities that suit your group.
          </p>
          <ul className="mt-6 space-y-4">
            {combos.map(([title, text]) => (
              <li key={title} className="border-t border-border pt-4 text-[0.98rem] text-muted-foreground">
                <h5 className="inline font-semibold text-foreground">{title}:</h5> {text}
              </li>
            ))}
          </ul>
          <p className={`mt-6 ${body}`}>
            The facilities you use can be discussed during booking, based on availability and your
            requirements.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="shell max-w-3xl">
          <h3 className="display-xl text-balance">Explore the Property in 3D</h3>
          <p className={`mt-6 ${body}`}>
            Want to understand the property before your visit? Explore the available 3D walkthrough
            to see the spaces and plan your occasion.
          </p>
          <div className="mt-8">
            <ActionLink to="/explore">Explore the Property in 3D</ActionLink>
          </div>
        </div>
      </section>

      <ContactBand
        as="h3"
        title="Which Spaces Do You Need?"
        body="Tell us about your occasion, preferred dates and group size. Our team can help you discuss the facilities and arrangements for your visit."
        whatsappMessage="Hi, I would like to enquire about the facilities at Shri Grand Farm Stay."
        context="facilities_cta"
      />
    </>
  );
}
