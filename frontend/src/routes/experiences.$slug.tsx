import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { pageMeta, canonical, jsonLd, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { experiencePages, type ExpPage } from "@/data/experience-pages";
import { legacyExperienceRedirect } from "@/data/experience-categories";
import { ExperiencePageView } from "@/components/experiences/ExperiencePageView";

export const categoryBreadcrumbs = [
  { label: "Home", to: "/" },
  { label: "Experiences", to: "/experiences" },
];

/** Head tags shared by /experiences/$slug and /experiences/$slug/$member. */
export function experiencePageHead(page: ExpPage) {
  return {
    meta: pageMeta({
      title: page.seo.title,
      description: page.seo.description,
      keywords: page.seo.keywords,
      path: page.path,
    }),
    links: canonical(page.path),
    scripts: [
      ...jsonLd(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Experiences", path: "/experiences" },
          { name: page.hero.h1, path: page.path },
        ]),
      ),
      ...(page.faq.length ? jsonLd(faqSchema(page.faq)) : []),
    ],
  };
}

export const Route = createFileRoute("/experiences/$slug")({
  loader: ({ params }) => {
    // Old individual-experience URLs (e.g. /experiences/wedding) now live as
    // a subsection of a category page — redirect straight to it.
    const legacy = legacyExperienceRedirect[params.slug];
    if (legacy) {
      throw redirect({
        to: "/experiences/$slug/$member",
        params: { slug: legacy.category, member: legacy.member },
      });
    }
    const page = experiencePages[params.slug];
    if (!page) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? experiencePages[loaderData.slug] : undefined;
    if (!page) {
      return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    }
    return experiencePageHead(page);
  },
  component: CategoryRoute,
});

function CategoryRoute() {
  const { slug } = Route.useLoaderData();
  const page = experiencePages[slug]!;
  return <ExperiencePageView page={page} breadcrumbs={categoryBreadcrumbs} />;
}
