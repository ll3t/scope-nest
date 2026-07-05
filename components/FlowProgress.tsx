"use client";

import { motion, useReducedMotion } from "framer-motion";

const labels = ["التعريف", "بياناتك", "فكرتك"];

export function FlowProgress({ step }: { step: 1 | 2 | 3 }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full max-w-md" aria-label={`الخطوة ${step} من 3`}>
      <div className="mb-3 flex items-center justify-between text-xs text-[var(--muted)]">
        {labels.map((label, index) => (
          <span key={label} className={index + 1 <= step ? "text-white" : ""}>{label}</span>
        ))}
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-[#14233a]">
        <motion.div
          className="h-full origin-right rounded-full bg-gradient-to-l from-[var(--cyan)] via-[var(--brand)] to-[var(--violet)] shadow-[0_0_18px_rgba(103,213,255,0.65)]"
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: step / 3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
