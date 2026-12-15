import { createFileRoute, notFound } from "@tanstack/react-router";
import { experiencePages } from "@/data/experience-pages";
import { ExperiencePageView } from "@/components/experiences/ExperiencePageView";
import { categoryBreadcrumbs, experiencePageHead } from "./experiences.$slug";

// /experiences/<category>/<experience> — the category page, opened at that
// experience's section (replaces the old /experiences/<category>#<experience>).
// Canonical points at the category page, which holds the same content.
export const Route = createFileRoute("/experiences_/$slug/$member")({
  loader: ({ params }) => {
    const page = experiencePages[params.slug];
    const hasSection = page?.sections.some((s) => s.id === params.member);
    if (!page || !hasSection) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? experiencePages[loaderData.slug] : undefined;
    if (!page) {
      return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    }
    return experiencePageHead(page);
  },
  component: MemberRoute,
});

function MemberRoute() {
  const { slug } = Route.useLoaderData();
  const { member } = Route.useParams();
  const page = experiencePages[slug]!;
  return <ExperiencePageView page={page} focus={member} breadcrumbs={categoryBreadcrumbs} />;
}
