import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProjectDetailContent from "@/app/projects/[slug]/ProjectDetailContent";
import { projects } from "@/data/projects";

type Props = {
  params: {
    slug: string;
  };
};

type MetadataProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} — Shahariar`,
    description: project.description,

    openGraph: {
      title: project.title,
      description: project.description,
      images: ["/og-image.png"],
    },
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) return notFound();

  return <ProjectDetailContent project={project} />;
}
