import React from "react";
import Container from "@/components/ui/Container";

import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";

const Contact = () => {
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
              Contact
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
              Let’s Build
              <span className="block text-cyan-400">Something Great</span>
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
              Interested in collaboration, freelance opportunities, scalable web
              applications, or modern digital experiences? Let’s connect.
            </p>
          </Reveal>
        </RevealStagger>
        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* LEFT SIDE */}
          <RevealStagger className="space-y-6">
            {/* Intro Card */}
            <Reveal>
              <div
                className="
        rounded-[32px]
        border
        border-white/10
        bg-white/5
        p-8
        backdrop-blur-2xl
      "
              >
                <h2 className="text-2xl font-bold">
                  Collaboration & Opportunities
                </h2>

                <p
                  className="
          mt-5
          leading-relaxed
          text-white/60
        "
                >
                  I’m currently open to freelance work, collaborations, startup
                  projects, and modern full stack product development.
                </p>
              </div>
            </Reveal>

            {/* Contact Methods */}
            <Reveal>
              <div
                className="
        rounded-[32px]
        border
        border-white/10
        bg-white/5
        p-8
      "
              >
                <h3 className="text-xl font-semibold">Contact Methods</h3>

                <div className="mt-6 space-y-5">
                  <div>
                    <p className="text-sm text-white/40">Email</p>

                    <p className="mt-1 text-white/80">shahariar@example.com</p>
                  </div>

                  <div>
                    <p className="text-sm text-white/40">GitHub</p>

                    <p className="mt-1 text-white/80">github.com/ShahriarX2</p>
                  </div>

                  <div>
                    <p className="text-sm text-white/40">Location</p>

                    <p className="mt-1 text-white/80">Bangladesh</p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Status Card */}
            <Reveal variant="scale">
              <div
                className="
        rounded-[32px]
        border
        border-cyan-400/20
        bg-cyan-400/5
        p-8
      "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="
            h-3
            w-3
            rounded-full
            bg-cyan-400
            animate-pulse
          "
                  />

                  <p className="font-medium text-cyan-300">
                    Currently Available
                  </p>
                </div>

                <p
                  className="
          mt-4
          leading-relaxed
          text-white/60
        "
                >
                  Available for selected freelance projects and collaborations.
                </p>
              </div>
            </Reveal>
          </RevealStagger>
          {/* RIGHT SIDE */}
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
            <h2 className="text-2xl font-bold">Send a Message</h2>

            <p
              className="
      mt-4
      text-white/60
    "
            >
              Tell me about your project, idea, or collaboration opportunity.
            </p>

            <form className="mt-10 space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="
          text-sm
          text-white/50
        "
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="
          mt-2
          w-full
          rounded-2xl
          border
          border-white/10
          bg-black/20
          px-5
          py-4
          text-white
          outline-none
          transition
          placeholder:text-white/20
          focus:border-cyan-400/30
        "
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="
          text-sm
          text-white/50
        "
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="
          mt-2
          w-full
          rounded-2xl
          border
          border-white/10
          bg-black/20
          px-5
          py-4
          text-white
          outline-none
          transition
          placeholder:text-white/20
          focus:border-cyan-400/30
        "
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="projectDetails"
                  className="
          text-sm
          text-white/50
        "
                >
                  Project Details
                </label>

                <textarea
                  id="projectDetails"
                  rows={6}
                  placeholder="Tell me about your project..."
                  className="
          mt-2
          w-full
          rounded-2xl
          border
          border-white/10
          bg-black/20
          px-5
          py-4
          text-white
          outline-none
          transition
          placeholder:text-white/20
          focus:border-cyan-400/30
        "
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="
        w-full
        rounded-2xl
        bg-cyan-400
        px-6
        py-4
        font-medium
        text-black
        transition
        hover:scale-[1.02]
      "
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </main>
  );
};

export default Contact;
