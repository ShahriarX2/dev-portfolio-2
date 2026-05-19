import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import Container from "@/components/ui/Container";
import type { Metadata } from "next";

import { generateMetadata } from "@/lib/seo/generateMetadata";

export const metadata: Metadata = generateMetadata({
  title: "About — Shahariar",
  description:
    "Learn more about Shahariar, a full stack developer focused on scalable systems and immersive web experiences.",
});

export default function AboutPage() {
  return (
    <main className="relative py-24">
      <Container>
        {/* Page Header */}
        <section className="max-w-4xl">
          <RevealStagger>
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
                About Me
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
                Building Modern
                <span className="block text-cyan-400">Digital Experiences</span>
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
                I’m a full stack developer focused on creating scalable web
                applications, modern interfaces, and immersive user experiences
                using contemporary web technologies.
              </p>
            </Reveal>
          </RevealStagger>
        </section>
        {/* Story Section */}
        <section className="mt-32 grid gap-16 lg:grid-cols-2">
          {/* Left */}
          <RevealStagger>
            <Reveal>
              <h2 className="text-3xl font-bold">My Journey</h2>
            </Reveal>

            <Reveal>
              <p className="mt-6 leading-relaxed text-white/60">
                My development journey started through curiosity about how
                modern web applications work behind the scenes. Over time, that
                curiosity evolved into building full stack systems focused on
                performance, scalability, and user experience.
              </p>
            </Reveal>

            <Reveal>
              <p className="mt-6 leading-relaxed text-white/60">
                I enjoy architecting applications that blend clean frontend
                experiences with efficient backend systems. My primary focus is
                modern React ecosystems, scalable APIs, and developer-focused
                tooling.
              </p>
            </Reveal>
          </RevealStagger>

          {/* Right Card */}
          <Reveal
            variant="scale"
            className="
      rounded-[32px]
      border
      border-white/10
      bg-white/5
      p-8
      backdrop-blur-2xl
    "
          >
            <RevealStagger className="space-y-8">
              <Reveal>
                <div>
                  <p className="text-sm text-white/40">Primary Stack</p>

                  <h3 className="mt-2 text-xl font-semibold">
                    Next.js + TypeScript
                  </h3>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <p className="text-sm text-white/40">Current Focus</p>

                  <h3 className="mt-2 text-xl font-semibold">
                    Full Stack Platforms
                  </h3>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <p className="text-sm text-white/40">Interests</p>

                  <h3 className="mt-2 text-xl font-semibold">
                    UI Systems & Architecture
                  </h3>
                </div>
              </Reveal>
            </RevealStagger>
          </Reveal>
        </section>
        {/* Timeline */}
        <section className="mt-32">
          <RevealStagger>
            <Reveal className="max-w-3xl">
              <h2 className="text-3xl font-bold">Experience Journey</h2>

              <p className="mt-4 text-white/60">
                Key stages of my development progression.
              </p>
            </Reveal>

            <RevealStagger className="mt-16 space-y-10">
              {[
                {
                  year: "2023",
                  title: "Started Frontend Development",
                  description:
                    "Learned HTML, CSS, JavaScript, and React fundamentals.",
                },
                {
                  year: "2024",
                  title: "Explored Full Stack Development",
                  description:
                    "Worked with APIs, databases, authentication, and deployment systems.",
                },
                {
                  year: "2025",
                  title: "Building Production-Level Systems",
                  description:
                    "Focused on scalable architectures, Next.js ecosystems, and immersive UI systems.",
                },
              ].map((item) => (
                <Reveal
                  key={item.year}
                  className="
            flex
            gap-6
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-6
          "
                >
                  <div
                    className="
              text-cyan-400
              font-bold
              min-w-[80px]
            "
                  >
                    {item.year}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>

                    <p className="mt-3 text-white/60">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </RevealStagger>
          </RevealStagger>
        </section>
        {/* Expertise */}
        <section className="mt-32">
          <RevealStagger>
            <Reveal className="max-w-3xl">
              <h2 className="text-3xl font-bold">Core Expertise</h2>

              <p className="mt-4 text-white/60">
                Areas I focus on while building modern applications.
              </p>
            </Reveal>

            <RevealStagger className="mt-12 grid gap-6 md:grid-cols-2">
              {[
                "Frontend Architecture",
                "Full Stack Systems",
                "Responsive UI/UX",
                "Performance Optimization",
                "API Integration",
                "Developer Experience",
              ].map((item) => (
                <Reveal
                  key={item}
                  variant="scale"
                  className="
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-6
          "
                >
                  <h3 className="text-xl font-semibold">{item}</h3>
                </Reveal>
              ))}
            </RevealStagger>
          </RevealStagger>
        </section>
        {/* CTA */}
        <Reveal
          variant="scale"
          className="
    mt-32
    rounded-[32px]
    border
    border-white/10
    bg-white/5
    p-10
    text-center
    backdrop-blur-2xl
  "
        >
          <RevealStagger>
            <Reveal>
              <h2 className="text-4xl font-black">
                Let’s Build Something Great
              </h2>
            </Reveal>

            <Reveal>
              <p className="mt-6 text-white/60">
                Interested in collaboration, freelance work, or building modern
                digital products together?
              </p>
            </Reveal>

            <Reveal>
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
                Get In Touch
              </button>
            </Reveal>
          </RevealStagger>
        </Reveal>
      </Container>
    </main>
  );
}
