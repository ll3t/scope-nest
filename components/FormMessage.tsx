"use client";

import { AnimatePresence, motion } from "framer-motion";

export function FormMessage({ message, tone = "error" }: { message?: string; tone?: "error" | "success" }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          className={`mt-2 text-sm font-medium ${tone === "success" ? "text-[var(--success)]" : "text-[var(--danger)]"}`}
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
