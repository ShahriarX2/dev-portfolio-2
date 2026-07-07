import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import Container from "@/components/ui/Container";

export default function ContactCTA() {
  return (
    <section className="relative py-28">
      <Container>
        {/* Main Card */}
        <Reveal
          variant="scale"
          className="
            relative
            overflow-hidden
            rounded-[32px]
            border
            border-white/10
            bg-white/5
            p-10
            backdrop-blur-2xl
            lg:p-16
          "
        >
          {/* Glow Background */}
          <div className="absolute inset-0 bg-cyan-400/5 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* LEFT SIDE */}
            <RevealStagger>
              {/* Badge */}
              <Reveal>
                <div
                  className="
                    mb-6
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
                  Available for Work
                </div>
              </Reveal>

              {/* Heading */}
              <Reveal>
                <h2
                  className="
                    text-4xl
                    font-black
                    leading-tight
                    sm:text-5xl
                  "
                >
                  Let’s Build Something
                  <span className="block text-cyan-400">Amazing Together</span>
                </h2>
              </Reveal>

              {/* Description */}
              <Reveal>
                <p
                  className="
                    mt-6
                    max-w-xl
                    text-lg
                    leading-relaxed
                    text-white/60
                  "
                >
                  I’m currently open to freelance, contract, and full-time
                  opportunities. If you’re building something meaningful, I’d
                  love to hear about it.
                </p>
              </Reveal>

              {/* Primary CTA Buttons */}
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
                  Hire Me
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
                    hover:bg-cyan-400/10
                  "
                >
                  Download Resume
                </button>
              </Reveal>
            </RevealStagger>

            {/* RIGHT SIDE */}
            <RevealStagger className="space-y-6">
              {/* Email Card */}
              <Reveal>
                <div
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-black/20
                    p-6
                    backdrop-blur-xl
                    transition
                    duration-300
                    hover:border-cyan-400/30
                  "
                >
                  <p className="text-sm text-white/50">Email Me</p>

                  <p className="mt-2 text-lg font-medium text-white">
                    shahriarhossen550@gmail.com
                  </p>
                </div>
              </Reveal>

              {/* Social Links */}
              <RevealStagger
                className="
                  grid
                  grid-cols-2
                  gap-4
                "
              >
                {["GitHub", "LinkedIn", "Twitter", "Facebook"].map((item) => (
                  <Reveal
                    key={item}
                    className="
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        p-4
                        text-center
                        text-sm
                        text-white/70
                        transition
                        duration-300
                        hover:border-cyan-400/30
                        hover:text-cyan-300
                      "
                  >
                    {item}
                  </Reveal>
                ))}
              </RevealStagger>

              {/* Small Info */}
              <Reveal>
                <div
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    p-5
                    text-sm
                    text-white/50
                  "
                >
                  Typical response time:{" "}
                  <span className="text-cyan-300">24–48 hours</span>
                </div>
              </Reveal>
            </RevealStagger>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
