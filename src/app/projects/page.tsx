import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import Container from "@/components/ui/Container";
import type { Metadata } from "next";
import { generateMetadata } from "@/lib/seo/generateMetadata";

export const metadata: Metadata = generateMetadata({
  title: "Projects — Shahariar",
  description:
    "Explore full stack applications, cinematic UI systems, and scalable digital products built by Shahariar.",
});

const projects = [
  {
    title: "Jubotara News",
    category: "Full Stack",
    description:
      "A modern full-stack news platform built with scalable architecture, optimized content delivery, and responsive UI/UX.",
    tech: ["Next.js", "MongoDB", "Tailwind", "Node.js"],
    featured: true,
  },
  {
    title: "Developer Portfolio",
    category: "Frontend",
    description:
      "Interactive developer portfolio with futuristic UI and immersive developer experience.",
    tech: ["Next.js", "TypeScript", "Framer Motion"],
  },
  {
    title: "Headless CMS Dashboard",
    category: "Full Stack",
    description:
      "Admin dashboard system with content management and analytics integration.",
    tech: ["Supabase", "PostgreSQL", "React"],
  },
  {
    id: 4,
    title: "AI Content Platform",
    category: "AI Tools",
    description: "AI-powered publishing and content workflow platform.",
    tech: ["Next.js", "OpenAI", "Node.js"],
  },
];

const Projects = () => {
  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);
  return (
    <main className="relative py-24">
      <Container>
        {/* HERO */}
        <RevealStagger className="max-w-4xl">
          <Reveal>
            <div
              className="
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
              Projects
            </div>
          </Reveal>

          <Reveal>
            <h1
              className="
                mt-6
                text-5xl
                font-black
                leading-tight
                tracking-tight
                sm:text-6xl
              "
            >
              Building Digital
              <span className="block text-cyan-400">Product Experiences</span>
            </h1>
          </Reveal>

          <Reveal>
            <p
              className="
                mt-8
                max-w-3xl
                text-lg
                leading-relaxed
                text-white/60
              "
            >
              A curated collection of modern web applications, full stack
              systems, immersive interfaces, and scalable digital platforms.
            </p>
          </Reveal>
        </RevealStagger>
        {/* FILTERS */}
        <RevealStagger
          className="
    mt-16
    flex
    flex-wrap
    gap-4
  "
        >
          {["All", "Full Stack", "Frontend", "AI Tools"].map((item) => (
            <Reveal key={item}>
              <button
                type="button"
                className="
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    px-5
                    py-3
                    text-sm
                    text-white/70
                    transition
                    hover:border-cyan-400/30
                    hover:text-cyan-300
                    "
              >
                {item}
              </button>
            </Reveal>
          ))}
          {/* FEATURED PROJECT */}
          {featuredProject && (
            <Reveal
              variant="scale"
              className="
                group
                relative
                mt-20
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                backdrop-blur-2xl
                "
            >
              <div
                className="
                    absolute inset-0
                    bg-cyan-400/0
                    transition
                    duration-500
                    group-hover:bg-cyan-400/5
                "
              />

              <div
                className="
                    grid
                    gap-10
                    p-8
                    lg:grid-cols-2
                    lg:p-12
                "
              >
                {/* LEFT */}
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

                  <h2
                    className="
                        mt-6
                        text-4xl
                        font-black
                        tracking-tight
                    "
                  >
                    {featuredProject.title}
                  </h2>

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

                  {/* TECH */}
                  <RevealStagger
                    className="
                        mt-8
                        flex
                        flex-wrap
                        gap-3
                    "
                  >
                    {featuredProject.tech.map((tech) => (
                      <Reveal key={tech}>
                        <div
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
                        </div>
                      </Reveal>
                    ))}
                  </RevealStagger>
                </div>

                {/* RIGHT VISUAL */}
                <div
                  className="
                    relative
                    flex
                    min-h-80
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
                  <div className="text-white/40">Project Preview</div>
                </div>
              </div>
            </Reveal>
          )}
        </RevealStagger>
        {/* PROJECT GRID */}
        <RevealStagger
          className="
                mt-20
                grid
                gap-6
                md:grid-cols-2
            "
        >
          {otherProjects.map((project) => (
            <Reveal key={project.title} variant="scale">
              <div
                className="
                    group
                    relative
                    overflow-hidden
                    rounded-[28px]
                    border
                    border-white/10
                    bg-white/5
                    p-6
                    transition
                    hover:border-cyan-400/20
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

                <div className="relative">
                  <div
                    className="
                        inline-flex
                        rounded-full
                        border
                        border-white/10
                        bg-black/20
                        px-3
                        py-1
                        text-xs
                        text-white/50
                        "
                  >
                    {project.category}
                  </div>

                  <h3
                    className="
                        mt-5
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

                  {/* TECH */}
                  <div
                    className="
                        mt-6
                        flex
                        flex-wrap
                        gap-2
                        "
                  >
                    {project.tech.map((tech) => (
                      <div
                        key={tech}
                        className="
                            rounded-lg
                            border
                            border-white/10
                            bg-black/20
                            px-3
                            py-1
                            text-xs
                            text-white/60
                            "
                      >
                        {tech}
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    className="
                        mt-8
                        text-sm
                        text-cyan-300
                        transition
                        hover:text-cyan-200
                        "
                  >
                    View Project →
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealStagger>
        <RevealStagger>
          {/* CTA */}
          <Reveal
            className="
                mt-24
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                p-10
                text-center
                backdrop-blur-2xl
            "
          >
            <h2 className="text-4xl font-black">
              Interested in Working Together?
            </h2>

            <p className="mt-6 text-white/60">
              Let’s build scalable, modern, and immersive digital products.
            </p>

            <button
              type="button"
              className="
                mt-8
                rounded-2xl
                bg-cyan-400
                px-6
                py-3
                font-medium
                text-black
                transition
                hover:scale-105
                "
            >
              Start a Conversation
            </button>
          </Reveal>
        </RevealStagger>
      </Container>
    </main>
  );
};

export default Projects;
