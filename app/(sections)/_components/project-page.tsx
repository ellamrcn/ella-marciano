import Link from "next/link";
import type { Series } from "@/app/content";
import { Gallery } from "@/app/(sections)/_components/gallery";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function ProjectPage({ series, slug }: { series: Series; slug: string }) {
  const index = series.projects.findIndex((project) => project.slug === slug);
  const project = series.projects[index];
  const next = series.projects[(index + 1) % series.projects.length];

  return (
    <>
      <SiteHeader />
      <main className="page">
        <h1 className="page__title hand-marker">{project.title}</h1>
        <Gallery photos={project.photos} label={project.title} />
        <p className="project-next">
          <span>Next project</span>
          <Link href={`${series.href}/${next.slug}`} className="project-next__link hand-marker">
            {next.title}
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
