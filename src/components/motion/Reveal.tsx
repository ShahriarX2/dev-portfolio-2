"use client";

import { motion } from "framer-motion";

import { useRevealStagger } from "@/components/motion/RevealStagger";
import { fadeIn, fadeUp, scaleUp } from "@/lib/motion/presets";

type VariantType = "fadeUp" | "fade" | "scale";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: VariantType;
}

const variantMap = {
  fadeUp,
  fade: fadeIn,
  scale: scaleUp,
};

export default function Reveal({
  children,
  className,
  delay = 0,
  variant = "fadeUp",
}: RevealProps) {
  const selectedVariant = variantMap[variant];
  const isStaggered = useRevealStagger();
  const viewportAnimationProps = isStaggered
    ? {}
    : {
        initial: "hidden",
        whileInView: "show",
        viewport: {
          once: true,
          amount: 0.15,
        },
      };

  return (
    <motion.div
      className={className}
      variants={selectedVariant}
      {...viewportAnimationProps}
      transition={{
        delay,
        duration: 0.5,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
