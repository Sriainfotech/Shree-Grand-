import { useEffect, type ElementType, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { site } from "@/config/site";
import { images } from "@/data/images";
import { categoryBySlug } from "@/data/experience-categories";
import { cn } from "@/lib/utils";
import { responsive } from "@/lib/img";
import { PageHero } from "@/components/ui/page";
import { Figure, InfoNote } from "@/components/ui/section";
import { ActionLink, WhatsAppButton } from "@/components/ui/actions";
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";
import type { ExpBlock, ExpPage, ExpSection, HeadingLevel } from "@/data/experience-pages";

/*
 * Renders an experiences page (main or category) with the ORIGINAL site
 * layout — hero, overview, member sections (text + image, spaces + timeline),
 * FAQ accordion, CTA band — fed with the marketing copy from
 * data/experience-pages.ts. Heading *levels* come from the copy file; the
 * visual styling is the original design's, independent of the tag used.
 */

function Heading({
  level,
  className,
  children,
}: {
  level: HeadingLevel;
  className?: string | undefined;
  children: ReactNode;
}) {
  const Tag = `h${level}` as ElementType;
  return <Tag className={className}>{children}</Tag>;
}

type Block<T extends ExpBlock["t"]> = Extract<ExpBlock, { t: T }>;
type CtaBlock = Block<"cta">;

const subHeadingClass = "eyebrow";
const textClass = "text-[0.98rem] leading-relaxed text-muted-foreground";

/** A call-to-action from the copy: tag keeps the PDF level, look is the original button. */
function CtaButton({
  block,
  whatsapp,
  context,
  variant,
  light,
}: {
  block: CtaBlock;
  whatsapp: string;
  context: string;
  variant: "solid" | "outline" | "gold" | "ghostLight";
  light?: boolean;
}) {
  return (
    <Heading level={block.l} className="m-0 text-base font-normal normal-case tracking-normal">
      {block.wa ? (
        <WhatsAppButton
          variant={light ? "ghostLight" : "outline"}
          message={whatsapp}
          label={block.label}
          context={context}
        />
      ) : (
        <ActionLink to={block.to ?? "/"} variant={variant}>
          {block.label}
        </ActionLink>
      )}
    </Heading>
  );
}

/** Generic copy blocks (headings, paragraphs, lists, buttons) in the original text style. */
function TextBlocks({ blocks, page, context }: { blocks: ExpBlock[]; page: ExpPage; context: string }) {
  const out: ReactNode[] = [];
  let firstHeading = true;
  let ctaRun: CtaBlock[] = [];
  const flushCtas = (key: number) => {
    if (!ctaRun.length) return;
    const run = ctaRun;
    ctaRun = [];
    out.push(
      <div key={`c${key}`} className="mt-8 flex flex-wrap gap-4">
        {run.map((b, i) => (
          <CtaButton
            key={i}
            block={b}
            whatsapp={page.whatsapp}
            context={context}
            variant={i === 0 ? "solid" : "outline"}
          />
        ))}
      </div>,
    );
  };
  blocks.forEach((b, n) => {
    if (b.t === "cta") {
      ctaRun.push(b);
      return;
    }
    flushCtas(n);
    switch (b.t) {
      case "h":
        out.push(
          <Heading
            key={n}
            level={b.l}
            className={cn(
              firstHeading ? "display-xl text-balance" : "display-lg mt-8 text-balance",
            )}
          >
            {b.text}
          </Heading>,
        );
        firstHeading = false;
        break;
      case "p":
        out.push(
          <p key={n} className={cn("mt-5", textClass)}>
            {b.text}
          </p>,
        );
        break;
      case "ul":
        out.push(
          <ul key={n} className="mt-4 list-disc space-y-1.5 pl-6 text-sm text-muted-foreground">
            {b.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>,
        );
        break;
      case "ol":
        out.push(<Timeline key={n} items={b.items} />);
        break;
      default:
        break;
    }
  });
  flushCtas(blocks.length);
  return <>{out}</>;
}

function Timeline({ items }: { items: string[] }) {
  return (
    <ol className="mt-5 space-y-3">
      {items.map((step, i) => (
        <li key={step} className="flex gap-4 text-sm">
          <span className="text-[0.66rem] tracking-[0.2em] text-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}

/* ─────────────────────────── member (occasion) section ─────────────────────────── */

type Parsed = {
  head: ExpBlock[];
  idealH?: Block<"h">;
  ideal: string[];
  spacesH?: Block<"h">;
  spaces: string[];
  timeH?: Block<"h">;
  timeline: string[];
  note?: string;
  ctas: CtaBlock[];
};

function parseMember(blocks: ExpBlock[]): Parsed {
  const r: Parsed = { head: [], ideal: [], spaces: [], timeline: [], ctas: [] };
  let group: "head" | "ideal" | "spaces" | "time" = "head";
  for (const b of blocks) {
    if (b.t === "h") {
      if (/^ideal for/i.test(b.text)) {
        group = "ideal";
        r.idealH = b;
      } else if (/^spaces/i.test(b.text)) {
        group = "spaces";
        r.spacesH = b;
      } else if (/^a typical/i.test(b.text)) {
        group = "time";
        r.timeH = b;
      } else r.head.push(b);
    } else if (b.t === "ul") {
      if (group === "ideal") r.ideal.push(...b.items);
      else if (group === "spaces") r.spaces.push(...b.items);
      else r.head.push(b);
    } else if (b.t === "ol") {
      if (group === "time") r.timeline.push(...b.items);
      else r.head.push(b);
    } else if (b.t === "p") {
      if (group === "time" && r.timeline.length) r.note = b.text;
      else r.head.push(b);
    } else if (b.t === "cta") {
      r.ctas.push(b);
    }
  }
  return r;
}

function MemberSection({ section, page }: { section: ExpSection; page: ExpPage }) {
  const m = parseMember(section.blocks);
  const [title, ...restHead] = m.head;
  const hasLower = m.spaces.length > 0 || m.timeline.length > 0;
  return (
    <div
      id={section.id}
      className="scroll-mt-28 border-t border-border pt-14 first:border-t-0 first:pt-0"
    >
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
        <div>
          {title && title.t === "h" ? (
            <Heading level={title.l} className="display-xl text-balance">
              {title.text}
            </Heading>
          ) : null}
          {restHead.map((b, n) =>
            b.t === "h" ? (
              <Heading key={n} level={b.l} className="mt-5 text-[1.05rem] italic text-muted-foreground">
                {b.text}
              </Heading>
            ) : b.t === "p" ? (
              <p key={n} className={cn("mt-5", textClass)}>
                {b.text}
              </p>
            ) : null,
          )}
          {m.ideal.length && m.idealH ? (
            <div className="mt-8">
              <Heading level={m.idealH.l} className={subHeadingClass}>
                {m.idealH.text}
              </Heading>
              <ul className="mt-4 flex flex-wrap gap-2">
                {m.ideal.map((a) => (
                  <li
                    key={a}
                    className="border border-border px-4 py-2 text-[0.64rem] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {m.ctas.length ? (
            <div className="mt-8 flex flex-wrap gap-4">
              {m.ctas.map((c, i) => (
                <CtaButton
                  key={i}
                  block={c}
                  whatsapp={page.whatsapp}
                  context={`experience_${section.id ?? "section"}`}
                  variant={i === 0 ? "solid" : "outline"}
                />
              ))}
            </div>
          ) : null}
        </div>
        {section.image ? (
          <Figure src={images[section.image.key]} alt={section.image.alt} ratio="4/3" />
        ) : null}
      </div>

      {hasLower ? (
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {m.spaces.length && m.spacesH ? (
            <div>
              <Heading level={m.spacesH.l} className={subHeadingClass}>
                {m.spacesH.text}
              </Heading>
              <ul className="mt-5 grid gap-3">
                {m.spaces.map((s) => {
                  const [name, ...desc] = s.split(" – ");
                  return (
                    <li key={s}>
                      <Link
                        to="/facilities"
                        className="block border border-border bg-card px-5 py-4 text-sm transition-colors hover:bg-secondary"
                      >
                        <span className="font-semibold">{name}</span>
                        {desc.length ? (
                          <span className="mt-1 block text-muted-foreground">{desc.join(" – ")}</span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
          {m.timeline.length && m.timeH ? (
            <div>
              <Heading level={m.timeH.l} className={subHeadingClass}>
                {m.timeH.text}
              </Heading>
              <Timeline items={m.timeline} />
              {m.note ? <InfoNote className="mt-6">{m.note}</InfoNote> : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/* ─────────────────────────────────── FAQ ─────────────────────────────────── */

function FaqSection({ section, page }: { section: ExpSection; page: ExpPage }) {
  const titleBlock = section.blocks.find((b): b is Block<"h"> => b.t === "h");
  const qLevel =
    (section.blocks.filter((b): b is Block<"h"> => b.t === "h")[1]?.l as HeadingLevel | undefined) ??
    4;
  return (
    <section className="section-y bg-secondary/50">
      <div className="shell max-w-3xl">
        {titleBlock ? (
          <Heading level={titleBlock.l} className="display-xl text-balance">
            {titleBlock.text}
          </Heading>
        ) : null}
        <Accordion type="single" collapsible className="mt-10">
          {page.faq.map((item, i) => (
            <AccordionItem key={item.question} value={`faq-${i}`}>
              <AccordionPrimitive.Header asChild>
                <Heading level={qLevel} className="flex">
                  <AccordionPrimitive.Trigger className="flex flex-1 cursor-pointer items-center justify-between py-5 text-left text-[1.15rem] font-medium leading-snug transition-all hover:underline sm:text-[1.25rem] [&[data-state=open]>svg]:rotate-180">
                    {item.question}
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200" />
                  </AccordionPrimitive.Trigger>
                </Heading>
              </AccordionPrimitive.Header>
              <AccordionContent className="text-[1.02rem] leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ───────────────────────────────── CTA band ───────────────────────────────── */

/** Original closing band (same markup as CtaBand) with the PDF's heading levels. */
function ExpCtaBand({ section, page, context }: { section: ExpSection; page: ExpPage; context: string }) {
  const ctas = section.blocks.filter((b): b is CtaBlock => b.t === "cta");
  const contact = section.blocks.find((b): b is Block<"contact"> => b.t === "contact");
  const rest = section.blocks.filter((b) => b.t === "h" || b.t === "p");
  let titled = false;
  return (
    <section className="section-y bg-forest-deep text-primary-foreground">
      <div className="shell text-center">
        {rest.map((b, n) => {
          if (b.t === "h") {
            const first = !titled;
            titled = true;
            return (
              <Heading
                key={n}
                level={b.l}
                className={cn("display-xl mx-auto max-w-3xl text-balance", !first && "mt-6")}
              >
                {b.text}
              </Heading>
            );
          }
          if (b.t === "p")
            return (
              <p
                key={n}
                className="mx-auto mt-6 max-w-xl text-[0.98rem] leading-relaxed text-primary-foreground/75"
              >
                {b.text}
              </p>
            );
          return null;
        })}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {ctas.map((c, i) => (
            <CtaButton
              key={i}
              block={c}
              whatsapp={page.whatsapp}
              context={context}
              variant={i === 0 ? "gold" : "ghostLight"}
              light
            />
          ))}
        </div>
        {contact ? (
          <div className="mt-8 space-y-1 text-sm text-primary-foreground/75">
            {(
              [
                ["Location", `${site.location.village}, ${site.location.city}, ${site.location.state}`],
                ["Phone", site.contact.phoneDisplay],
                ["Email", site.contact.email],
              ] as [string, string][]
            ).map(([label, value]) => (
              <Heading key={label} level={contact.l} className="m-0 text-sm font-normal normal-case tracking-normal">
                <span className="font-semibold text-primary-foreground">{label}:</span> {value}
              </Heading>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ─────────────────────────────── category cards ─────────────────────────────── */

function CardsGrid({ block }: { block: Block<"cards"> }) {
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-2">
      {block.cards.map((c) => (
        <Link
          key={c.title}
          to={c.to as never}
          className="group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden bg-ink p-8 text-primary-foreground"
        >
          <img
            src={images[c.image]}
            {...responsive(images[c.image], "(min-width: 640px) 50vw, 100vw")}
            alt={c.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90 transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <div aria-hidden className="absolute inset-0 -z-10 card-scrim" />
          <Heading level={c.titleLevel} className="display-xl">
            {c.title}
          </Heading>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/80">{c.text}</p>
          <Heading
            level={c.ctaLevel}
            className="mt-6 inline-block w-fit border-b border-accent pb-1 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-accent"
          >
            {c.ctaLabel}
          </Heading>
        </Link>
      ))}
    </div>
  );
}

/* ───────────────────────────────────── page ───────────────────────────────────── */

const isFaq = (s: ExpSection) =>
  s.blocks.some((b) => b.t === "h" && /^frequently asked questions/i.test(b.text));
const isGuest = (s: ExpSection) => s.blocks.some((b) => b.t === "h" && /^guest stories/i.test(b.text));

export function ExperiencePageView({
  page,
  focus,
  breadcrumbs,
}: {
  page: ExpPage;
  focus?: string | undefined;
  breadcrumbs: { label: string; to: string }[];
}) {
  useEffect(() => {
    if (!focus) return;
    document.getElementById(focus)?.scrollIntoView({ block: "start" });
  }, [focus]);

  const context = `experience_category_${page.slug || "main"}`;
  const eyebrow = (page.slug && categoryBySlug(page.slug)?.name) || "Experiences";
  const last = page.sections.length - 1;

  // Group consecutive member sections so they share one container, as in the original page.
  const nodes: ReactNode[] = [];
  let i = 0;
  while (i < page.sections.length) {
    const s = page.sections[i]!;
    if (s.id && s.image) {
      const group: ExpSection[] = [];
      while (i < page.sections.length && page.sections[i]!.id && page.sections[i]!.image) {
        group.push(page.sections[i]!);
        i++;
      }
      nodes.push(
        <section key={`m${group[0]!.id}`} className="pb-[clamp(4rem,9vw,8.5rem)]">
          <div className="shell space-y-14">
            {group.map((g) => (
              <MemberSection key={g.id} section={g} page={page} />
            ))}
          </div>
        </section>,
      );
      continue;
    }
    if (isFaq(s)) {
      nodes.push(<FaqSection key={`f${i}`} section={s} page={page} />);
    } else if (i === last && i > 0) {
      nodes.push(<ExpCtaBand key={`b${i}`} section={s} page={page} context={context} />);
    } else if (isGuest(s)) {
      const h = s.blocks.find((b): b is Block<"h"> => b.t === "h");
      const text = s.blocks.find((b): b is Block<"p"> => b.t === "p");
      nodes.push(
        <section key={`g${i}`} className="section-y">
          <div className="shell">
            {h ? (
              <Heading level={h.l} className="display-xl mx-auto max-w-2xl text-balance text-center">
                {h.text}
              </Heading>
            ) : null}
            {text ? (
              <div className="mt-12 border border-dashed border-border bg-card px-8 py-16 text-center">
                <p className="display-lg font-display">{text.text.split(/(?<=\.)\s+/)[0]}</p>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {text.text.split(/(?<=\.)\s+/).slice(1).join(" ")}
                </p>
              </div>
            ) : null}
          </div>
        </section>,
      );
    } else if (s.blocks.some((b) => b.t === "cards")) {
      nodes.push(
        <section key={`s${i}`} className="section-y">
          <div className="shell">
            {s.blocks.map((b, n) =>
              b.t === "h" ? (
                <Heading key={n} level={b.l} className="display-xl max-w-2xl text-balance">
                  {b.text}
                </Heading>
              ) : b.t === "cards" ? (
                <CardsGrid key={n} block={b} />
              ) : null,
            )}
          </div>
        </section>,
      );
    } else {
      nodes.push(
        <section key={`s${i}`} className="section-y">
          <div className="shell max-w-3xl">
            <TextBlocks blocks={s.blocks} page={page} context={context} />
          </div>
        </section>,
      );
    }
    i++;
  }

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={page.hero.h1}
        intro={page.hero.intro}
        image={images[page.hero.image]}
        imageAlt={page.hero.alt}
        breadcrumbs={breadcrumbs}
      />
      {nodes}
    </>
  );
}
