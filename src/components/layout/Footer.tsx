import Container from "@/components/ui/Container";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10 bg-[#050816]">
      <Container>
        {/* MAIN FOOTER GRID */}
        <div className="grid gap-12 py-16 lg:grid-cols-3">
          {/* BRAND SECTION */}
          <div>
            <h3 className="text-2xl font-bold tracking-tight">SHAHARIAR</h3>

            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Full Stack Developer focused on building scalable web
              applications, modern UI systems, and high-performance digital
              products.
            </p>

            <div className="mt-6 text-xs text-white/40">
              Building the web, one system at a time.
            </div>
          </div>

          {/* NAVIGATION LINKS */}
          <div>
            <h4 className="text-sm font-semibold text-white/80">Navigation</h4>

            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <Link href="/" className="hover:text-cyan-400 transition">
                Home
              </Link>
              <Link href="/projects" className="hover:text-cyan-400 transition">
                Projects
              </Link>
              <Link href="/about" className="hover:text-cyan-400 transition">
                About
              </Link>
              <Link href="/blog" className="hover:text-cyan-400 transition">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-cyan-400 transition">
                Contact
              </Link>
            </div>
          </div>

          {/* CONNECT SECTION */}
          <div>
            <h4 className="text-sm font-semibold text-white/80">Connect</h4>

            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <Link href="#" className="hover:text-cyan-400 transition">
                GitHub
              </Link>
              <Link href="#" className="hover:text-cyan-400 transition">
                LinkedIn
              </Link>
              <Link href="#" className="hover:text-cyan-400 transition">
                Twitter
              </Link>
              <Link href="#" className="hover:text-cyan-400 transition">
                Email
              </Link>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/40 md:flex-row">
          <div>
            © {new Date().getFullYear()} SHAHARIAR. All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Available for freelance work</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
