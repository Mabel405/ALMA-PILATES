"use client";

import { motion, type Transition } from "framer-motion";
import type { ReactNode } from "react";

const transition: Transition = {
  type: "spring",
  duration: 0.8,
  stiffness: 120,
  damping: 18,
};

const initial = {
  opacity: 0,
  y: 40,
};

const whileInView = {
  opacity: 1,
  y: 0,
};

export function MotionTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      transition={transition}
      initial={initial}
      whileInView={whileInView}
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.div>
  );
}