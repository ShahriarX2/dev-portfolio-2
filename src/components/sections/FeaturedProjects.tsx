"use client";

import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import Container from "@/components/ui/Container";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  const featuredProject = projects.find((project) => project.featured);

  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section className="relative py-24">
      <Container>
        <RevealStagger>
          {/* Section Header */}
          <Reveal className="mx-auto max-w-2xl text-center">
            <div
              className="
                mb-4
                inline-flex
                rounded-full
                border
                border-cyan-400/20
                bg-cyan-400/10
                px-4
                py-2
                text-sm
                text-cyan-300
              "
            >
              Featured Work
            </div>

            <h2
              className="
                text-4xl
                font-black
                tracking-tight
                sm:text-5xl
              "
            >
              Selected Projects
            </h2>

            <p
              className="
                mt-6
                text-lg
                leading-relaxed
                text-white/60
              "
            >
              A collection of full stack applications, platforms, and digital
              experiences focused on scalability, performance, and modern UI.
            </p>
          </Reveal>

          {/* Featured Project */}
          {featuredProject && (
            <Reveal
              variant="scale"
              className="
                group
                relative
                mt-16
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                backdrop-blur-2xl
              "
            >
              {/* Glow */}
              <div
                className="
                absolute
                inset-0
                bg-cyan-400/0
                transition
                duration-500
                group-hover:bg-cyan-400/5
              "
              />

              <div className="grid gap-10 p-8 lg:grid-cols-2 lg:p-12">
                {/* Left */}
                <div>
                  <div
                    className="
                    inline-flex
                    rounded-full
                    border
                    border-cyan-400/20
                    bg-cyan-400/10
                    px-3
                    py-1
                    text-xs
                    text-cyan-300
                  "
                  >
                    Featured Project
                  </div>

                  <Reveal>
                    <h3
                      className="
                      mt-6
                      text-4xl
                      font-black
                      tracking-tight
                    "
                    >
                      {featuredProject.title}
                    </h3>
                  </Reveal>

                  <Reveal>
                    <p
                      className="
                      mt-6
                      text-lg
                      leading-relaxed
                      text-white/60
                    "
                    >
                      {featuredProject.description}
                    </p>
                  </Reveal>

                  {/* Tech Stack */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    {featuredProject.tech.map((tech) => (
                      <Reveal
                        key={tech}
                        className="
                        rounded-xl
                        border
                        border-white/10
                        bg-black/20
                        px-4
                        py-2
                        text-sm
                        text-white/70
                      "
                      >
                        {tech}
                      </Reveal>
                    ))}
                  </div>

                  {/* Buttons */}
                  <Reveal className="mt-10 flex flex-wrap gap-4">
                    <button
                      type="button"
                      className="
                      rounded-2xl
                      bg-cyan-400
                      px-6
                      py-3
                      font-medium
                      text-black
                      transition
                      duration-300
                      hover:scale-110
                      cursor-pointer
                    "
                    >
                      Live Demo
                    </button>

                    <button
                      type="button"
                      className="
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/5
                      px-6
                      py-3
                      font-medium
                      text-white
                      transition
                      duration-300
                      hover:border-cyan-400/30
                    "
                    >
                      View Details
                    </button>
                  </Reveal>
                </div>

                {/* Right Preview */}
                <Reveal variant="fade" className="relative">
                  <div
                    className="
                    relative
                    flex
                    h-full
                    min-h-75
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                    bg-linear-to-br
                    from-cyan-400/20
                    to-purple-500/20
                  "
                  >
                    <div
                      className="
                      absolute
                      inset-0
                      bg-grid
                      opacity-20
                    "
                    />

                    <div
                      className="
                      relative
                      text-center
                    "
                    >
                      <img
                        src="/jubotara-news.jpg"
                        alt={featuredProject.title}
                        className="object-cover"
                      />
                    </div>
                  </div>
                </Reveal>
              </div>
            </Reveal>
          )}
        </RevealStagger>

        {/* Secondary Projects */}
        <RevealStagger className="mt-10 grid gap-6 md:grid-cols-2">
          {otherProjects.map((project) => (
            <Reveal
              key={project.title}
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
                transition
                duration-300
                hover:border-cyan-400/30
                hover:bg-cyan-400/5
              "
            >
              <h3
                className="
                  text-2xl
                  font-bold
                "
              >
                {project.title}
              </h3>

              <p
                className="
                  mt-4
                  leading-relaxed
                  text-white/60
                "
              >
                {project.description}
              </p>

              {/* Tech */}
              <div className="mt-6 flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <div
                    key={tech}
                    className="
                      rounded-xl
                      border
                      border-white/10
                      bg-black/20
                      px-3
                      py-1
                      text-sm
                      text-white/70
                    "
                  >
                    {tech}
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  className="
                    text-sm
                    text-cyan-300
                    transition
                    hover:text-cyan-200
                  "
                >
                  View Project →
                </button>
              </div>
            </Reveal>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
