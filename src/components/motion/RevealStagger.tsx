"use client";

import { motion } from "framer-motion";
import { createContext, useContext } from "react";
import { staggerContainer } from "@/lib/motion/presets";

const RevealStaggerContext = createContext(false);

export function useRevealStagger() {
  return useContext(RevealStaggerContext);
}

interface RevealStaggerProps {
  children: React.ReactNode;
  className?: string;
}

export default function RevealStagger({
  children,
  className,
}: RevealStaggerProps) {
  return (
    <RevealStaggerContext.Provider value>
      <motion.div
        className={className}
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.15,
        }}
      >
        {children}
      </motion.div>
    </RevealStaggerContext.Provider>
  );
}
