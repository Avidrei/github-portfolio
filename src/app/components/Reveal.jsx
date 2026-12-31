"use client";

import { domAnimation, LazyMotion, m, MotionConfig } from "framer-motion";

const item = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1], // smooth “easeOutExpo” feel
    },
  },
};

export default function Reveal({ children, className = "" }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          className={className}
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {children}
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
