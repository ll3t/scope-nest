"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BrandMark } from "@/components/BrandLogo";

const signals = [
  { label: "موقع ويب", left: "20%", top: "30%", delay: 0 },
  { label: "متجر إلكتروني", left: "72%", top: "24%", delay: 0.9 },
  { label: "إدارة حسابات", left: "76%", top: "68%", delay: 1.7 },
  { label: "بروفايل", left: "27%", top: "76%", delay: 2.3 },
];

export function RadarField() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[34rem]"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full border border-cyan-200/10 bg-[#020811]/35 shadow-[inset_0_0_80px_rgba(17,112,170,0.08),0_0_90px_rgba(0,0,0,0.45)] backdrop-blur-[2px]" />
      {[12, 27, 42].map((inset, index) => (
        <motion.div
          key={inset}
          className="absolute rounded-full border border-cyan-200/[0.13]"
          style={{ inset: `${inset}%` }}
          animate={reduceMotion ? undefined : { opacity: [0.24, 0.7, 0.24], scale: [0.98, 1.015, 0.98] }}
          transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.6 }}
        />
      ))}

      <div className="absolute inset-[5%] overflow-hidden rounded-full">
        <motion.div
          className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_285deg,rgba(103,213,255,0.02)_310deg,rgba(103,213,255,0.26)_352deg,transparent_360deg)]"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-200/45 to-transparent shadow-[0_0_12px_rgba(103,213,255,0.45)]"
          animate={reduceMotion ? undefined : { y: [-170, 170, -170], opacity: [0, 0.7, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="absolute left-1/2 top-[5%] h-[90%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-200/10 to-transparent" />
      <div className="absolute left-[5%] top-1/2 h-px w-[90%] -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent" />

      {signals.map((signal) => (
        <motion.div
          key={signal.label}
          className="absolute z-[2] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-cyan-100/20 bg-[#03101d]/80 px-2.5 py-1.5 text-[9px] font-semibold text-cyan-50 shadow-[0_10px_30px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md sm:px-3 sm:py-2 sm:text-[11px]"
          style={{ left: signal.left, top: signal.top }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.72 }}
          animate={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: [0.58, 1, 0.72], scale: [0.94, 1.04, 0.98] }}
          transition={{ duration: 3.4, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut", delay: signal.delay }}
        >
          <motion.span
            className="absolute -inset-2 rounded-xl border border-cyan-200/20"
            animate={reduceMotion ? undefined : { scale: [0.82, 1.24], opacity: [0.55, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: signal.delay }}
          />
          <span className="relative">{signal.label}</span>
        </motion.div>
      ))}

      <motion.div
        className="absolute left-1/2 top-1/2 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan-200/15 bg-[#030a14]/72 shadow-[0_0_65px_rgba(22,140,255,0.16),inset_0_0_30px_rgba(103,213,255,0.04)] backdrop-blur-xl"
        animate={reduceMotion ? undefined : { boxShadow: ["0 0 45px rgba(22,140,255,.09)", "0 0 78px rgba(22,140,255,.2)", "0 0 45px rgba(22,140,255,.09)"] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="scale-90">
          <BrandMark />
        </div>
      </motion.div>
    </motion.div>
  );
}
