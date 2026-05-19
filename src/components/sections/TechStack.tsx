"use client";

import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import Container from "@/components/ui/Container";

const techCategories = [
  {
    title: "Frontend",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    techs: ["Node.js", "Express", "REST API", "Authentication"],
  },
  {
    title: "Database",
    techs: ["PostgreSQL", "Supabase", "MongoDB"],
  },
  {
    title: "Tools",
    techs: ["Git", "GitHub", "Vercel", "Figma"],
  },
];

export default function TechStack() {
  return (
    <section className="relative py-24">
      <Container>
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <RevealStagger>
            <Reveal>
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
                Technical Stack
              </div>
            </Reveal>
            <Reveal>
              <h2
                className="
                text-4xl
                font-black
                tracking-tight
              sm:text-5xl
            "
              >
                Technologies I Work With
              </h2>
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
                Modern tools and technologies I use to build scalable,
                high-performance web applications and digital experiences.
              </p>
            </Reveal>
          </RevealStagger>
        </div>

        {/* Stack Grid */}
        <RevealStagger className="mt-16 grid gap-6 md:grid-cols-2">
          {techCategories.map((category) => (
            <Reveal
              variant="scale"
              key={category.title}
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
              {/* Category Title */}
              <h3
                className="
                  text-2xl
                  font-bold
                  text-cyan-300
                "
              >
                {category.title}
              </h3>

              {/* Tech List */}
              <div className="mt-6 flex flex-wrap gap-3">
                {category.techs.map((tech) => (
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
                      transition
                      duration-300
                      hover:border-cyan-400/30
                      hover:text-cyan-300
                    "
                  >
                    {tech}
                  </Reveal>
                ))}
              </div>
            </Reveal>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
