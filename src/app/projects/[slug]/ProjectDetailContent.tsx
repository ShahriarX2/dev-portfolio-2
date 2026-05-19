"use client";

import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import Container from "@/components/ui/Container";
import type { Project } from "@/data/projects";

type ProjectDetailContentProps = {
  project: Project;
};

export default function ProjectDetailContent({
  project,
}: ProjectDetailContentProps) {
  return (
    <main className="relative py-24">
      <Container>
        <RevealStagger className="max-w-4xl">
          <Reveal>
            <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              {project.category}
            </div>
          </Reveal>

          <Reveal>
            <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">
              {project.title}
            </h1>
          </Reveal>

          <Reveal>
            <p className="mt-8 text-lg text-white/60">{project.description}</p>
          </Reveal>
        </RevealStagger>

        <section className="mt-20 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="text-2xl font-bold">Overview</h2>
              <p className="mt-4 text-white/60 leading-relaxed">
                {project.overview}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div>
              <h2 className="text-2xl font-bold">Problem</h2>
              <p className="mt-4 text-white/60 leading-relaxed">
                {project.problem}
              </p>
            </div>
          </Reveal>
        </section>

        <section className="mt-16">
          <Reveal>
            <h2 className="text-2xl font-bold">Solution</h2>

            <p className="mt-4 text-white/60 leading-relaxed">
              {project.solution}
            </p>
          </Reveal>
        </section>

        <section className="mt-16">
          <Reveal>
            <h2 className="text-2xl font-bold">Tech Stack</h2>
          </Reveal>

          <RevealStagger className="mt-6 flex flex-wrap gap-3">
            {project.tech.map((tech) => (
              <Reveal key={tech}>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
                  {tech}
                </div>
              </Reveal>
            ))}
          </RevealStagger>
        </section>

        <section className="mt-16">
          <Reveal>
            <h2 className="text-2xl font-bold">Outcome</h2>

            <p className="mt-4 text-white/60 leading-relaxed">
              {project.outcome}
            </p>
          </Reveal>
        </section>

        <Reveal className="mt-20 rounded-[32px] border border-white/10 bg-white/5 p-10 text-center">
          <h2 className="text-3xl font-black">Want to see this in action?</h2>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="rounded-2xl bg-cyan-400 px-6 py-3 font-medium text-black"
              >
                Live Demo
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3"
              >
                GitHub
              </a>
            )}
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
