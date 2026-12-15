import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, canonical } from "@/lib/seo";
import { experiencesMainPage as page } from "@/data/experience-pages";
import { ExperiencePageView } from "@/components/experiences/ExperiencePageView";

export const Route = createFileRoute("/experiences/")({
  head: () => ({
    meta: pageMeta({
      title: page.seo.title,
      description: page.seo.description,
      keywords: page.seo.keywords,
      path: page.path,
    }),
    links: canonical(page.path),
  }),
  component: ExperiencesPage,
});

function ExperiencesPage() {
  return (
    <ExperiencePageView
      page={page}
      breadcrumbs={[
        { label: "Home", to: "/" },
        { label: "Experiences", to: "/experiences" },
      ]}
    />
  );
}
