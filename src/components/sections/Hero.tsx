"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <RevealStagger className="space-y-6">
            {/* Badge */}
            <Reveal>
              <div
                className="
                  mb-6
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-cyan-400/20
                  bg-cyan-400/10
                  px-4
                  py-2
                  text-sm
                  text-cyan-300
                  backdrop-blur-xl
                "
              >
                Full Stack Developer
              </div>
            </Reveal>

            {/* Main Heading */}
            <Reveal>
              <h1
                className="
                  text-5xl
                  font-black
                  leading-tight
                  tracking-tight
                  sm:text-6xl
                  lg:text-7xl
                "
              >
                Building
                <span className="block text-cyan-400">Modern Web</span>
                Experiences
              </h1>
            </Reveal>

            {/* Animated Typing */}
            <Reveal className="mt-6 text-xl text-white/70 sm:text-2xl">
              <TypeAnimation
                sequence={[
                  "Next.js Applications",
                  2000,
                  "Full Stack Platforms",
                  2000,
                  "Scalable CMS Systems",
                  2000,
                  "Interactive User Experiences",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </Reveal>

            {/* Description */}
            <Reveal>
              <p
                className="
                  mt-8
                  max-w-xl
                  text-lg
                  leading-relaxed
                  text-white/60
                "
              >
                I design and develop high-performance full stack applications
                with modern technologies focused on scalability, performance,
                and user experience.
              </p>
            </Reveal>

            {/* CTA Buttons */}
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
                  hover:scale-105
                "
              >
                View Projects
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
                  backdrop-blur-xl
                  transition
                  duration-300
                  hover:border-cyan-400/30
                  hover:bg-cyan-400/10
                "
              >
                Download Resume
              </button>
            </Reveal>
          </RevealStagger>

          {/* RIGHT CONTENT */}
          <Reveal variant="scale" className="relative">
            {/* Glow */}
            <motion.div
              animate={{
                opacity: [0.2, 0.35, 0.2], // Fade in and out
                scale: [1, 1.05, 1], // Slightly scale up and down
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
              }}
              className="
                absolute
                inset-0
                rounded-3xl
                bg-cyan-400/10
                blur-3xl
              "
            />

            {/* Terminal Card */}
            <motion.div
              animate={{
                y: [0, -10, 0], // Move up and down
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-2xl
              "
            >
              {/* Terminal Header */}
              <div
                className="
                  flex
                  items-center
                  gap-2
                  border-b
                  border-white/10
                  px-6
                  py-4
                "
              >
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              {/* Terminal Content */}
              <div className="space-y-4 p-6 font-mono text-sm">
                <div>
                  <span className="text-cyan-400">$</span> npm run dev
                </div>

                <div className="text-green-400">
                  ✓ Project started successfully
                </div>

                <div>
                  <span className="text-cyan-400">$</span> Initializing Next.js
                  application...
                </div>

                <div>
                  <span className="text-cyan-400">$</span> Connecting Supabase
                  database...
                </div>

                <div className="text-green-400">✓ System online</div>

                <div className="text-white/40">Ready for deployment...</div>
              </div>
            </motion.div>
          </Reveal>
          <Reveal
            delay={1.5}
            variant="fade"
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-xs"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Scroll to explore ↓
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
