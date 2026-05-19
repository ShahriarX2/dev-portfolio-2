"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "@/components/ui/Container";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      label: "Projects",
      href: "/projects",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-wide">
            SHAHARIAR
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="
                  text-sm
                  text-white/70
                  transition
                  duration-300
                  hover:text-cyan-400
                "
              >
                {item.label}
              </Link>
            ))}

            {/* CTA Button */}
            <button
              type="button"
              className="
                rounded-xl
                border
                border-cyan-400/30
                bg-cyan-400/10
                px-4
                py-2
                text-sm
                text-cyan-300
                transition
                duration-300
                hover:bg-cyan-400/20
              "
            >
              Resume
            </button>
          </nav>

          {/* Mobile Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            <div className="space-y-1">
              <span className="block h-0.5 w-6 bg-white"></span>
              <span className="block h-0.5 w-6 bg-white"></span>
              <span className="block h-0.5 w-6 bg-white"></span>
            </div>
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#050816]/95 backdrop-blur-xl md:hidden">
          <Container>
            <nav className="flex flex-col py-6">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="
                    py-3
                    text-white/70
                    transition
                    hover:text-cyan-400
                  "
                >
                  {item.label}
                </Link>
              ))}

              <button
                type="button"
                className="
                  mt-4
                  rounded-xl
                  border
                  border-cyan-400/30
                  bg-cyan-400/10
                  px-4
                  py-2
                  text-cyan-300
                "
              >
                Resume
              </button>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
