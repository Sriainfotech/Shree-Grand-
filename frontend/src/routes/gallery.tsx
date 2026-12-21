import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { pageMeta, canonical } from "@/lib/seo";
import { images } from "@/data/images";
import { photoCategories, type PhotoCategoryId } from "@/data/gallery";
import { PageHero, CtaBand } from "@/components/ui/page";
import { SectionHeader, Figure, Chip } from "@/components/ui/section";
import { ActionLink } from "@/components/ui/actions";
import { ArchViz } from "@/components/explore/ArchViz";
import { whatsappMessages } from "@/config/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: pageMeta({
      title: "Farm Stay Photos & Gallery in Mancherial | Shri Grand",
      description:
        "Explore photos of Shri Grand Farm Stay in Vempally, Mancherial, featuring its pool, rooms, lawn, party hall, garden and celebration spaces.",
      path: "/gallery",
    }),
    links: canonical("/gallery"),
  }),
  component: GalleryPage,
});

const chips: { id: PhotoCategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  ...photoCategories.map((c) => ({ id: c.id, label: c.label })),
];

function GalleryPage() {
  const [category, setCategory] = useState<PhotoCategoryId | "all">("all");

  const sections =
    category === "all" ? photoCategories : photoCategories.filter((c) => c.id === category);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A LOOK AROUND THE PROPERTY"
        intro="Pool, rooms, dining, garden, campfire, party hall and more — grouped by the part of the property you want to see."
        image={images.aerial}
        imageAlt="Aerial view of the pool, lawn and play area at Shri Grand Farm Stay"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Gallery", to: "/gallery" },
        ]}
      />

      <section className="section-y">
        <div className="shell">
          <SectionHeader
            eyebrow="Browse by space"
            title="Filter the gallery"
            intro="Filter by the space you're planning around, or browse everything."
          />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Photos are grouped by space — property and grounds, pool, rooms, dining, campfire,
            children's play area and party hall — so you can quickly picture the specific area
            you're planning your stay or event around.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {chips.map((c) => (
              <Chip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
                {c.label}
              </Chip>
            ))}
          </div>

          <div className="mt-14 space-y-16">
            {sections.map((section) => (
              <div key={section.id}>
                {category === "all" ? (
                  <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-primary">
                    {section.label}
                  </h3>
                ) : null}
                <div
                  className={
                    "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" + (category === "all" ? " mt-6" : "")
                  }
                >
                  {section.photos.map((p, i) => (
                    <Figure
                      key={`${section.id}-${i}`}
                      src={p.src}
                      alt={p.caption}
                      ratio="4/3"
                      caption={p.caption}
                      priority={category === "all" && i === 0}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* EXPLORE IN 3D — coming soon */}
      <section className="section-y bg-secondary/50">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="Explore in 3D"
              title="Step inside Shri Grand — coming soon"
              intro="An interactive walkthrough is being prepared. The visual beside this is an architectural placeholder, not a render of the actual farmhouse."
            />
            <div className="mt-10">
              <ActionLink to="/explore" variant="outline">
                Open the 3D preview
              </ActionLink>
            </div>
          </div>
          <ArchViz className="w-full" />
        </div>
      </section>

      <CtaBand
        title="Want to see more before you book?"
        body="Ask us for specific photos of the space you're planning around."
        whatsappMessage={whatsappMessages.gallery}
        context="gallery_cta"
      />
    </>
  );
}
