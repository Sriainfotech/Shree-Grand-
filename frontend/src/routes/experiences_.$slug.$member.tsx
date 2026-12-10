import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageMeta, canonical } from "@/lib/seo";
import { experiences, type Experience } from "@/data/experiences";
import { categoryBySlug } from "@/data/experience-categories";
import { ExperienceCategoryPage } from "./experiences.$slug";

// /experiences/<category>/<experience> — the category page, opened at that
// experience's section (replaces the old /experiences/<category>#<experience>).
export const Route = createFileRoute("/experiences_/$slug/$member")({
  loader: ({ params }) => {
    const category = categoryBySlug(params.slug);
    if (!category || !category.members.includes(params.member)) throw notFound();
    const members = category.members
      .map((slug) => experiences.find((e) => e.slug === slug))
      .filter((e): e is Experience => Boolean(e));
    return { category, members };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    const experience = experiences.find((e) => e.slug === params.member);
    const path = `/experiences/${params.slug}/${params.member}`;
    return {
      meta: pageMeta({
        title: `${experience?.name ?? loaderData.category.name} — Shri Grand Farm Stay`,
        description: `${loaderData.category.tagline} ${loaderData.category.intro}`.slice(0, 155),
        path,
      }),
      links: canonical(path),
    };
  },
  component: MemberRoute,
});

function MemberRoute() {
  const { category, members } = Route.useLoaderData();
  const { member } = Route.useParams();
  return <ExperienceCategoryPage category={category} members={members} focus={member} />;
}
