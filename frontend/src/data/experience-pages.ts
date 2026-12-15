import type { ImageKey } from "./images";

/**
 * Page content for /experiences and the four category pages, supplied by the
 * digital marketing team (ShriGrandFarmStay.pdf). Heading levels are stored
 * per block exactly as tagged in that document — they intentionally differ
 * between pages, so do not "normalise" them.
 */
export type HeadingLevel = 2 | 3 | 4 | 5 | 6;

export type ExpBlock =
  | { t: "h"; l: HeadingLevel; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "cta"; l: HeadingLevel; label: string; to?: string; wa?: boolean }
  | { t: "contact"; l: HeadingLevel; email?: boolean }
  | { t: "cards"; cards: ExpCard[] };

export type ExpCard = {
  title: string;
  titleLevel: HeadingLevel;
  text: string;
  image: ImageKey;
  ctaLevel: HeadingLevel;
  ctaLabel: string;
  to: string;
};

export type ExpSection = {
  /** Anchor id — equals the experience slug so /experiences/<cat>/<slug> can scroll here. */
  id?: string;
  alt?: boolean;
  image?: { key: ImageKey; alt: string };
  blocks: ExpBlock[];
};

export type ExpFaq = { question: string; answer: string };

export type ExpPage = {
  slug: string;
  path: string;
  seo: { title: string; description: string; keywords: string[] };
  hero: { h1: string; intro?: string; image: ImageKey; alt: string };
  sections: ExpSection[];
  faq: ExpFaq[];
  /** Pre-filled WhatsApp text for the page's "Chat on WhatsApp" CTAs. */
  whatsapp: string;
};

const h = (l: HeadingLevel, text: string): ExpBlock => ({ t: "h", l, text });
const p = (text: string): ExpBlock => ({ t: "p", text });
const ul = (...items: string[]): ExpBlock => ({ t: "ul", items });
const ol = (...items: string[]): ExpBlock => ({ t: "ol", items });
const cta = (l: HeadingLevel, label: string, to: string): ExpBlock => ({ t: "cta", l, label, to });
const wa = (l: HeadingLevel, label: string): ExpBlock => ({ t: "cta", l, label, wa: true });
const contact = (l: HeadingLevel): ExpBlock => ({ t: "contact", l });

const BOOK = "/booking";
const PACKAGES = "/packages";

const faqBlocks = (
  titleLevel: HeadingLevel,
  qLevel: HeadingLevel,
  faq: ExpFaq[],
): ExpBlock[] => [
  h(titleLevel, "Frequently Asked Questions"),
  ...faq.flatMap((f): ExpBlock[] => [h(qLevel, f.question), p(f.answer)]),
];

/* ───────────────────────── Main /experiences page ───────────────────────── */

export const experiencesMainPage: ExpPage = {
  slug: "",
  path: "/experiences",
  seo: {
    title: "Farm Stay Experiences in Mancherial | Shri Grand",
    description:
      "Explore family stays, private celebrations, weddings and corporate outings at Shri Grand Farm Stay in Vempally, Mancherial.",
    keywords: [
      "Farm Stay Experiences in Mancherial",
      "Farm Stay Experiences",
      "Family Getaway in Mancherial",
      "Private Celebrations in Mancherial",
      "Wedding Venue in Mancherial",
      "Corporate Outings in Mancherial",
    ],
  },
  hero: {
    h1: "Farm Stay Experiences in Mancherial – Make It Your Moment",
    image: "wedding",
    alt: "Celebration setup on a lawn at Shri Grand Farm Stay",
  },
  whatsapp: "Hi, I would like to enquire about Shri Grand Farm Stay.",
  faq: [],
  sections: [
    {
      blocks: [
        h(2, "Every Occasion Has a Format"),
        p(
          "Every occasion deserves a setting that suits the people and the plans behind it. Shri Grand Farm Stay in Vempally, Mancherial, offers four ways to enjoy the property.",
        ),
        p(
          "Whether you are planning a family getaway, birthday celebration, wedding function or corporate outing, you can explore the experience that matches your occasion.",
        ),
        p(
          "Each experience has its own page with details about the occasion, spaces used, typical timelines and common questions. You can also discuss your requirements with our team before booking.",
        ),
      ],
    },
    {
      alt: true,
      blocks: [
        h(3, "Choose Your Experience"),
        {
          t: "cards",
          cards: [
            {
              title: "Stays and Family Time",
              titleLevel: 4,
              text: "Enjoy family stays, weekend getaways and day trips on one private property. Spend time together and explore the spaces available for your visit.",
              image: "campfire",
              ctaLevel: 5,
              ctaLabel: "Explore Stays and Family Time",
              to: "/experiences/stays-family",
            },
            {
              title: "Celebrations",
              titleLevel: 4,
              text: "Make birthdays, private celebrations and send-offs special. Choose an indoor or outdoor setting based on your occasion and plans.",
              image: "hall",
              ctaLevel: 5,
              ctaLabel: "Explore Celebrations",
              to: "/experiences/celebrations",
            },
            {
              title: "Weddings and Pre-Wedding",
              titleLevel: 4,
              text: "Plan ceremonies, wedding functions and pre-wedding shoots at Shri Grand Farm Stay. Discuss the spaces and arrangements needed for your event.",
              image: "wedding",
              ctaLevel: 5,
              ctaLabel: "Explore Weddings and Pre-Wedding",
              to: "/experiences/weddings",
            },
            {
              title: "Corporate and Team Outings",
              titleLevel: 4,
              text: "Bring your colleagues together for corporate offsites and team outings. Explore indoor and outdoor spaces for your group's plans.",
              image: "corporate",
              ctaLevel: 5,
              ctaLabel: "Explore Corporate and Team Outings",
              to: "/experiences/corporate-outings",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        h(3, "Not Sure Which Experience Fits?"),
        p(
          "Tell us about your occasion, preferred date and group size. Our team can help you discuss the suitable spaces and booking arrangements.",
        ),
        p("You can also explore our facilities before deciding how to plan your visit."),
        cta(5, "Explore Facilities", "/facilities"),
        cta(5, "Book Your Stay", BOOK),
        wa(5, "Chat on WhatsApp"),
        contact(6),
      ],
    },
  ],
};

/* ───────────────────────────── Stays & Family Time ───────────────────────────── */

const staysFaq: ExpFaq[] = [
  {
    question: "Is there a limit on group size for a family stay?",
    answer:
      "Please contact our team with your expected group size. We can discuss the arrangements and available options for your dates.",
  },
  {
    question: "Can we visit for just a day without staying overnight?",
    answer:
      "Yes, day-out visits are offered. Contact our team to confirm the available timings and package inclusions.",
  },
  {
    question: "Is the property suitable for young children?",
    answer:
      "The property has a children's play area and outdoor spaces. Please discuss any specific requirements or supervision arrangements with our team.",
  },
];

const staysWa = "Hi, I would like to enquire about Stays & Family Time at Shri Grand Farm Stay.";
const indicative = "This is an indicative schedule. Actual timings depend on your booking.";
const bookExp = (l: HeadingLevel): ExpBlock[] => [
  cta(l, "Book this experience", BOOK),
  cta(l, "Explore packages", PACKAGES),
];

export const staysFamilyPage: ExpPage = {
  slug: "stays-family",
  path: "/experiences/stays-family",
  seo: {
    title: "Family Stay & Weekend Getaway in Mancherial | Shri Grand",
    description:
      "Plan a family stay, weekend getaway or day out at Shri Grand Farm Stay in Vempally, Mancherial. Enjoy private spaces, a pool, lawn and more.",
    keywords: [
      "Family Stay in Mancherial",
      "Weekend Getaway in Mancherial",
      "Family Farm Stay in Telangana",
      "Day Out Packages in Mancherial",
      "Private Farm Stay for Families",
      "Swimming Pool Farmhouse",
    ],
  },
  hero: {
    h1: "Family Stay, Weekend Getaway & Day Out in Mancherial",
    image: "campfire",
    alt: "Campfire evening at Shri Grand Farm Stay",
  },
  whatsapp: staysWa,
  faq: staysFaq,
  sections: [
    {
      blocks: [
        h(2, "Time Together, at Your Own Pace"),
        p(
          "Looking for a family stay in Mancherial or a relaxing weekend away? Shri Grand Farm Stay in Vempally offers a private setting for families, couples and friends.",
        ),
        p(
          "You can plan an overnight stay, a weekend getaway or a day visit. Enjoy the swimming pool, lawn, dining area, garden and other spaces during your visit.",
        ),
        p(
          "Whether you are travelling with children, spending time with elders or meeting friends, you can discuss your plans with our team.",
        ),
      ],
    },
    {
      id: "family",
      alt: true,
      image: { key: "poolFront", alt: "Family enjoying the swimming pool at Shri Grand Farm Stay" },
      blocks: [
        h(3, "01. Family Stay"),
        h(4, "Make Time for the Whole Family"),
        p(
          "A family stay at Shri Grand Farm Stay gives everyone room to spend time together. Children can enjoy the outdoor spaces, while adults can relax and share meals.",
        ),
        p(
          "The swimming pool, bedrooms, dining area, garden and children's play area offer different ways to enjoy your stay.",
        ),
        h(5, "Ideal for:"),
        ul("Families", "Multi-generation groups", "Extended family gatherings"),
        h(5, "Spaces you can explore:"),
        ul(
          "Bedrooms",
          "Air-conditioned rooms",
          "Swimming pool",
          "Children's play area",
          "Dining area",
          "Garden",
        ),
        h(5, "A typical family stay:"),
        ol(
          "Arrival and check-in",
          "Settle in and enjoy the pool or lawn",
          "Spend time over shared meals",
          "Enjoy the evening at leisure",
          "Check-out",
        ),
        p(indicative),
        ...bookExp(6),
      ],
    },
    {
      id: "weekend-getaway",
      image: { key: "campfire", alt: "Campfire setting for a weekend getaway" },
      blocks: [
        h(3, "02. Weekend Getaway"),
        h(4, "Take a Break from Your Usual Routine"),
        p(
          "A weekend getaway offers time to slow down and enjoy a different setting. Visit with your partner, friends or a small group.",
        ),
        p(
          "Spend time at the swimming pool, relax on the lawn and enjoy the campfire setting. You can also discuss barbecue arrangements with our team.",
        ),
        h(5, "Ideal for:"),
        ul("Couples", "Friends", "Small groups", "Tourists"),
        h(5, "Spaces you can explore:"),
        ul("Swimming pool", "Campfire", "Lawn area", "Barbecue area", "Bedrooms"),
        h(5, "A typical weekend getaway:"),
        ol(
          "Arrive on the first day",
          "Enjoy the pool and outdoor spaces",
          "Spend the evening at leisure",
          "Stay overnight",
          "Enjoy the next morning before departure",
        ),
        p(indicative),
        ...bookExp(6),
      ],
    },
    {
      id: "day-out",
      alt: true,
      image: { key: "pool", alt: "Swimming pool and lawn for a day out" },
      blocks: [
        h(3, "03. Day Out Packages"),
        h(4, "Enjoy a Day Away with Family and Friends"),
        p(
          "Not planning an overnight stay? A day out at Shri Grand Farm Stay gives families and friends an opportunity to enjoy the property for the day.",
        ),
        p(
          "Spend time at the swimming pool, relax on the lawn and enjoy meals together. Day-out timings and package inclusions are confirmed during booking.",
        ),
        h(5, "Ideal for:"),
        ul("Families", "Friends", "Students", "Tourists"),
        h(5, "Spaces you can explore:"),
        ul("Swimming pool", "Lawn area", "Dining area", "Children's play area"),
        h(5, "A typical day out:"),
        ol("Arrival", "Pool and lawn time", "Lunch and time together", "Same-day departure"),
        p(indicative),
        ...bookExp(6),
      ],
    },
    {
      blocks: [
        h(3, "Plan Your Family Stay or Weekend Getaway"),
        p(
          "Every group has different plans. Share your preferred date, group size and type of visit with our team.",
        ),
        p(
          "We can discuss availability, suitable spaces and package details before you confirm your booking.",
        ),
      ],
    },
    { alt: true, blocks: faqBlocks(3, 4, staysFaq) },
    {
      blocks: [
        h(3, "Planning Stays and Family Time?"),
        p("Make time for a family getaway, a weekend with friends or a day out together."),
        cta(5, "Book your stay", BOOK),
        wa(6, "Chat on WhatsApp"),
        contact(6),
      ],
    },
  ],
};

/* ───────────────────────────────── Celebrations ───────────────────────────────── */

const celebFaq: ExpFaq[] = [
  {
    question: "Can we bring our own decorators or caterers?",
    answer:
      "Please discuss your decorator and catering requirements with our team before booking. We can confirm the arrangements permitted for your occasion.",
  },
  {
    question: "Is a DJ or sound system allowed for a party?",
    answer:
      "Please contact our team to confirm the sound system arrangements and any applicable restrictions for your event.",
  },
  {
    question: "Can we choose between the lawn and the party hall?",
    answer:
      "The property has both an open lawn and an indoor party hall. Discuss your preferred arrangement with our team based on availability and your occasion.",
  },
];

const celebWa = "Hi, I would like to enquire about Celebrations at Shri Grand Farm Stay.";
const celebIndicative =
  "This is an indicative schedule. Actual timings depend on your booked date and arrangements.";

export const celebrationsPage: ExpPage = {
  slug: "celebrations",
  path: "/experiences/celebrations",
  seo: {
    title: "Birthday & Celebration Venue in Mancherial | Shri Grand",
    description:
      "Celebrate birthdays, anniversaries and private parties at Shri Grand Farm Stay in Vempally, Mancherial. Enjoy a private lawn, party hall and more.",
    keywords: [
      "Birthday and Celebration Venue in Mancherial",
      "Birthday Party Venue in Mancherial",
      "Private Celebration Venue",
      "Anniversary Celebration Venue",
      "Bachelor Party Venue",
      "Bachelorette Party Venue",
      "Party Hall with Lawn in Mancherial",
    ],
  },
  hero: {
    h1: "Birthday Parties and Private Celebrations in Mancherial",
    image: "hall",
    alt: "Party hall and pergola at Shri Grand Farm Stay",
  },
  whatsapp: celebWa,
  faq: celebFaq,
  sections: [
    {
      blocks: [
        h(2, "Make the Moment Unforgettable"),
        p(
          "Planning a birthday party or private celebration in Mancherial? Shri Grand Farm Stay offers a private setting in Vempally for occasions worth celebrating.",
        ),
        p(
          "The property brings together an open lawn, indoor party hall, dining area, swimming pool and bedrooms. You can plan an indoor celebration, an outdoor gathering or a combination of both.",
        ),
        p(
          "From family birthdays and anniversaries to reunions and bachelor or bachelorette parties, discuss your plans with our team.",
        ),
      ],
    },
    {
      id: "birthday",
      alt: true,
      image: { key: "birthday", alt: "Outdoor dining and lawn set up for a birthday" },
      blocks: [
        h(2, "01. Birthday Parties"),
        h(3, "Birthdays with Space to Celebrate"),
        p(
          "Celebrate with family and friends at Shri Grand Farm Stay. Choose the lawn for an outdoor gathering or the party hall for an indoor celebration.",
        ),
        p(
          "The dining area, children's play area and on-site parking offer additional convenience for your guests.",
        ),
        h(4, "Ideal for:"),
        ul("Families", "Friends", "Event organisers"),
        h(4, "Spaces you can explore:"),
        ul("Party hall", "Lawn area", "Dining area", "Children's play area", "Parking"),
        h(4, "A typical birthday celebration:"),
        ol(
          "Guest arrival",
          "Cake cutting and celebrations",
          "Meal service",
          "Games and photographs",
          "Wrap-up and departure",
        ),
        p(celebIndicative),
        cta(5, "Book this experience", BOOK),
        cta(5, "Explore packages", PACKAGES),
      ],
    },
    {
      id: "private-celebration",
      image: { key: "hall", alt: "Party hall for private celebrations" },
      blocks: [
        h(2, "02. Private Celebrations"),
        h(3, "Celebrate Your Occasion Your Way"),
        p(
          "Some occasions do not fit into a fixed category. Plan anniversaries, family reunions, housewarmings and other private gatherings at Shri Grand Farm Stay.",
        ),
        p(
          "You can discuss how to use the indoor and outdoor spaces based on your occasion. The dining area, garden and campfire setting offer additional options for spending time together.",
        ),
        h(4, "Ideal for:"),
        ul("Families", "Couples", "Friends", "Event organisers"),
        h(4, "Spaces you can explore:"),
        ul("Party hall", "Lawn area", "Dining area", "Garden", "Campfire"),
        h(4, "A typical private celebration:"),
        ol("Guest arrival", "Celebration indoors or outdoors", "Dining and time together", "Departure"),
        p(celebIndicative),
        cta(5, "Book this experience", BOOK),
        cta(5, "Explore packages", PACKAGES),
      ],
    },
    {
      id: "bachelor-party",
      alt: true,
      image: { key: "campfirePit", alt: "Campfire and barbecue area for a private send-off" },
      blocks: [
        h(2, "03. Bachelor and Bachelorette Parties"),
        h(3, "A Private Setting for the Send-Off"),
        p(
          "Planning a bachelor or bachelorette party? Bring your friends together at Shri Grand Farm Stay for a private celebration.",
        ),
        p(
          "Spend time at the swimming pool, enjoy the outdoor spaces and discuss barbecue and campfire arrangements with our team. The party hall and bedrooms offer additional spaces for your plans.",
        ),
        h(4, "Ideal for:"),
        ul("Friends", "Couples", "Event organisers"),
        h(4, "Spaces you can explore:"),
        ul("Swimming pool", "Barbecue area", "Campfire", "Party hall", "Bedrooms"),
        h(4, "A typical celebration:"),
        ol(
          "Guest arrival",
          "Pool and leisure time",
          "Evening barbecue and campfire, subject to arrangements",
          "Overnight stay, if booked",
          "Departure",
        ),
        p(celebIndicative),
        cta(5, "Book this experience", BOOK),
        cta(5, "Explore packages", PACKAGES),
      ],
    },
    {
      blocks: [
        h(2, "Plan Your Celebration at Shri Grand Farm Stay"),
        p(
          "Every celebration has different requirements. Tell us your occasion, preferred date and expected group size.",
        ),
        p(
          "Our team can discuss the available spaces, catering arrangements and other requirements before confirming your booking.",
        ),
      ],
    },
    { alt: true, blocks: faqBlocks(3, 4, celebFaq) },
    {
      blocks: [
        h(2, "Planning a Celebration?"),
        p("Make your next birthday, anniversary or private gathering a memorable occasion."),
        cta(5, "Book your celebration", BOOK),
        wa(5, "Chat on WhatsApp"),
        contact(6),
      ],
    },
  ],
};

/* ─────────────────────────────── Weddings & Pre-Wedding ─────────────────────────────── */

const weddingFaq: ExpFaq[] = [
  {
    question: "Can we bring our own wedding planner, decorators or caterers?",
    answer:
      "Please discuss your preferred wedding planner, decorators and catering arrangements with our team. We can confirm the permitted arrangements before booking.",
  },
  {
    question: "How do we arrange a pre-wedding shoot slot?",
    answer:
      "Contact our team with your preferred date and shoot requirements. The available slot, access and arrangements can then be discussed.",
  },
  {
    question: "Can family stay overnight during wedding functions?",
    answer:
      "Bedrooms and air-conditioned rooms are available at the property. Contact our team to discuss room availability and accommodation requirements for your dates.",
  },
];

const weddingWa = "Hi, I would like to enquire about Weddings & Pre-Wedding at Shri Grand Farm Stay.";

export const weddingsPage: ExpPage = {
  slug: "weddings",
  path: "/experiences/weddings",
  seo: {
    title: "Wedding Venue & Pre-Wedding Shoots in Mancherial | Shri Grand",
    description:
      "Plan wedding functions and pre-wedding shoots at Shri Grand Farm Stay in Vempally, Mancherial, with a lawn, party hall, garden and pool.",
    keywords: [
      "Wedding Venue in Mancherial",
      "Destination Wedding Venue in Mancherial",
      "Wedding Farmhouse in Telangana",
      "Pre-Wedding Shoot Location in Mancherial",
      "Outdoor Wedding Venue",
      "Wedding Lawn in Mancherial",
    ],
  },
  hero: {
    h1: "Wedding Venue and Pre-Wedding Shoot Location in Mancherial",
    image: "wedding",
    alt: "Wedding setting at Shri Grand Farm Stay",
  },
  whatsapp: weddingWa,
  faq: weddingFaq,
  sections: [
    {
      blocks: [
        h(2, "Your Forever, Your Setting"),
        p(
          "Planning a wedding function or pre-wedding shoot in Mancherial? Shri Grand Farm Stay offers a private property in Vempally, Telangana, for wedding occasions and photography sessions.",
        ),
        p(
          "The property brings together an open lawn, indoor party hall, dining area, bedrooms, garden and swimming pool. These spaces can be considered when planning your wedding celebrations or shoot.",
        ),
        p(
          "Whether you are organising a wedding function with family or looking for different photography backdrops, discuss your requirements with our team.",
        ),
      ],
    },
    {
      id: "wedding",
      alt: true,
      image: { key: "wedding", alt: "Party hall and pergola for wedding functions" },
      blocks: [
        h(3, "01. Destination Weddings"),
        h(4, "A Private Setting for Your Special Day"),
        p(
          "Plan your wedding celebrations at Shri Grand Farm Stay. The open lawn provides an outdoor setting for ceremonies, while the indoor party hall offers another space for functions.",
        ),
        p(
          "The dining area can be used for guest meals. Bedrooms and air-conditioned rooms offer accommodation options for family members staying overnight, subject to availability.",
        ),
        h(4, "Ideal for:"),
        ul("Couples", "Families", "Wedding planners", "Event organisers"),
        h(4, "Spaces you can explore:"),
        ul(
          "Lawn area",
          "Party hall",
          "Dining area",
          "Bedrooms",
          "Air-conditioned rooms",
          "Parking",
          "Generator backup",
        ),
        h(4, "A typical wedding function:"),
        ol(
          "Guest arrival",
          "Ceremony on the lawn",
          "Function in the party hall",
          "Dinner and gathering",
          "Departure or overnight stay for family",
        ),
        p(
          "This is an indicative schedule. Actual timings and arrangements depend on your booked date and event plan.",
        ),
        cta(5, "Book this experience", BOOK),
        cta(5, "Explore packages", PACKAGES),
      ],
    },
    {
      id: "pre-wedding",
      image: { key: "garden", alt: "Garden and pergola backdrop for a pre-wedding shoot" },
      blocks: [
        h(3, "02. Pre-Wedding Shoots"),
        h(4, "Beautiful Backdrops in One Private Location"),
        p(
          "Looking for a pre-wedding shoot location in Mancherial? Shri Grand Farm Stay offers several spaces to consider for your photography session.",
        ),
        p(
          "The garden, lawn, swimming pool and campfire area provide different settings within the property. You can plan your shoot around the available spaces and preferred lighting.",
        ),
        p("Shoot slots and access arrangements are confirmed with the property team."),
        h(5, "Ideal for:"),
        ul("Couples", "Photographers", "Wedding planners"),
        h(5, "Spaces you can explore:"),
        ul("Garden", "Lawn area", "Swimming pool", "Campfire area"),
        h(5, "A typical pre-wedding shoot:"),
        ol(
          "Arrival and shoot planning",
          "First backdrop, such as the garden or lawn",
          "Additional backdrops, such as the pool or campfire area",
          "Final photographs and wrap-up",
        ),
        p(
          "This is an indicative schedule. Actual timings depend on the booked slot and arrangements.",
        ),
        cta(5, "Book this experience", BOOK),
        cta(5, "Explore packages", PACKAGES),
      ],
    },
    {
      alt: true,
      blocks: [
        h(3, "Plan Your Wedding or Pre-Wedding Experience"),
        p(
          "Every wedding and photography session has different requirements. Share your preferred date, group size and event details with our team.",
        ),
        p(
          "You can discuss the spaces, catering, accommodation and photography arrangements before confirming your booking.",
        ),
      ],
    },
    { blocks: faqBlocks(3, 4, weddingFaq) },
    {
      alt: true,
      blocks: [
        h(3, "Planning a Wedding or Pre-Wedding Shoot?"),
        p("Make your special occasion memorable at Shri Grand Farm Stay."),
        cta(5, "Book your experience", BOOK),
        wa(5, "Chat on WhatsApp"),
        contact(6),
      ],
    },
  ],
};

/* ───────────────────────────── Corporate & Team Outings ───────────────────────────── */

const corpFaq: ExpFaq[] = [
  {
    question: "Is Wi-Fi and power backup available for a corporate day?",
    answer:
      "Wi-Fi and generator backup are available at the property. Please discuss your specific connectivity and power requirements with our team before booking.",
  },
  {
    question: "Can catering be arranged for a large group?",
    answer:
      "Dining arrangements can be discussed during booking. Share your group size and meal requirements so the team can confirm the available arrangements.",
  },
  {
    question: "Can we book a half-day session instead of a full-day outing?",
    answer:
      "Please contact our team with your preferred date and duration. Half-day availability, timings and package details need to be confirmed before booking.",
  },
  {
    question: "Can we arrange team activities at the property?",
    answer:
      "The open lawn provides space for group activities. Discuss your planned activities and requirements with the team in advance.",
  },
  {
    question: "How can we enquire about a corporate booking?",
    answer:
      "Share your preferred date, group size and event requirements through the booking page or WhatsApp. The team can help you check availability and discuss the arrangements.",
  },
];

const corpWa = "Hi, I would like to enquire about Corporate & Team Outings at Shri Grand Farm Stay.";

export const corporateOutingsPage: ExpPage = {
  slug: "corporate-outings",
  path: "/experiences/corporate-outings",
  seo: {
    title: "Corporate & Team Outing in Mancherial | Shri Grand",
    description:
      "Plan corporate events, offsites and team outings at Shri Grand Farm Stay in Vempally, Mancherial, with a hall, lawn, pool and dining.",
    keywords: [
      "Corporate Outing Venue in Mancherial",
      "Corporate Team Outing in Mancherial",
      "Corporate Event Venue in Mancherial",
      "Team Outing in Mancherial",
      "Corporate Offsite in Telangana",
      "Team Day Out",
      "Private Farm Stay for Corporate Events",
    ],
  },
  hero: {
    h1: "Corporate Team Outings and Events in Mancherial",
    intro: "Work together. Get away together.",
    image: "corporate",
    alt: "Outdoor dining area for corporate outings at Shri Grand Farm Stay",
  },
  whatsapp: corpWa,
  faq: corpFaq,
  sections: [
    {
      blocks: [
        p(
          "Shri Grand Farm Stay offers a private setting in Vempally, Mancherial, for corporate events, offsites and team outings. Bring your team together for planning sessions, group activities, shared meals and relaxed moments.",
        ),
        p(
          "The property combines an indoor party hall with open outdoor spaces. Wi-Fi and generator backup support sessions that need a structured setting. The lawn, swimming pool and barbecue area offer space to unwind.",
        ),
      ],
    },
    {
      id: "corporate",
      alt: true,
      image: { key: "hall", alt: "Indoor party hall for corporate sessions" },
      blocks: [
        h(2, "Corporate Events"),
        p(
          "Plan corporate days, team meetings, offsites and workplace celebrations in a relaxed setting away from the usual office environment.",
        ),
        p(
          "The indoor party hall provides space for planned sessions and gatherings. The open lawn, dining area and other facilities can support different parts of your event.",
        ),
        h(4, "Ideal for:"),
        ul("Corporate clients", "Company teams", "Event organisers"),
        h(4, "Spaces available:"),
        ul(
          "Party Hall – An indoor space for sessions and gatherings.",
          "Lawn Area – Open green space for group activities.",
          "Dining Area – A shared space for meals.",
          "Parking – On-site parking for guests.",
          "Generator Backup – Power backup for the property.",
          "Wi-Fi – Internet connectivity for work-related requirements.",
        ),
        h(3, "A typical corporate event day"),
        ol(
          "Arrival and registration",
          "Morning session or planning meeting",
          "Lunch",
          "Afternoon activity or session",
          "Wrap-up and departure",
        ),
        p("This is an indicative schedule. Actual timings and arrangements are confirmed during booking."),
      ],
    },
    {
      id: "team-outing",
      image: { key: "diningOutdoor", alt: "Outdoor dining area for team outings" },
      blocks: [
        h(3, "Team Outings"),
        p(
          "Give your team a chance to step away from routine and spend time together. Shri Grand Farm Stay offers an outdoor setting for group activities, pool time, meals and relaxed team gatherings.",
        ),
        p(
          "Teams can use the lawn for activities and enjoy the swimming pool and barbecue area as part of their planned outing. The dining area provides a shared space for meals.",
        ),
        h(4, "Ideal for:"),
        ul("Corporate teams", "Student groups", "Organised groups"),
        h(4, "Spaces available:"),
        ul(
          "Lawn Area – Open space for team activities.",
          "Swimming Pool – A place to relax and enjoy pool time.",
          "Barbecue Area – An outdoor setting for barbecue arrangements.",
          "Dining Area – A shared space for meals.",
          "Parking – On-site parking for guests.",
        ),
        h(3, "A typical team outing day"),
        ol(
          "Arrival",
          "Team activities on the lawn",
          "Lunch",
          "Pool time",
          "Evening barbecue and departure",
        ),
        p(
          "This is an indicative schedule. The activities, timings and arrangements depend on your booking.",
        ),
      ],
    },
    {
      alt: true,
      blocks: [
        h(3, "Plan Your Corporate Event or Team Outing"),
        p(
          "Every group has different requirements. Share your preferred date, group size and event plan with our team.",
        ),
        p(
          "We can discuss the spaces, facilities, dining arrangements and schedule required for your visit. Prices are available on request.",
        ),
        cta(5, "Book your experience", BOOK),
        cta(5, "Explore packages", PACKAGES),
        wa(5, "Chat on WhatsApp"),
      ],
    },
    { blocks: faqBlocks(3, 4, corpFaq) },
    {
      alt: true,
      blocks: [
        h(3, "Guest Stories"),
        p(
          "Shri Grand Farm Stay is new. Guest reviews will be added as our first families, couples and teams celebrate with us. We will only publish genuine feedback received from our guests.",
        ),
      ],
    },
    {
      blocks: [
        h(3, "Plan Your Corporate & Team Outing"),
        p("Bring your team together for a day away from the usual routine."),
        p(
          "Share your date and group size with Shri Grand Farm Stay. Contact our team to discuss availability and arrangements.",
        ),
        cta(5, "Book your experience", BOOK),
        wa(5, "Chat on WhatsApp"),
      ],
    },
  ],
};

export const experiencePages: Record<string, ExpPage> = {
  "stays-family": staysFamilyPage,
  celebrations: celebrationsPage,
  weddings: weddingsPage,
  "corporate-outings": corporateOutingsPage,
};
