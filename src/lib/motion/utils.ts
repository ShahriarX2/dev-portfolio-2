import { Variants } from "framer-motion";

export function createVariant(base: Variants, delay = 0): Variants {
  return {
    hidden: base.hidden,
    show: {
      ...base.show,
      transition: {
        ...(base.show as any)?.transition,
        delay,
      },
    },
  };
}
