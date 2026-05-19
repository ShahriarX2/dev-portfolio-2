"use client";

import Reveal from "@/components/motion/Reveal";

export default function AnimatedContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Reveal>{children}</Reveal>;
}
