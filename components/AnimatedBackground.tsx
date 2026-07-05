"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function AnimatedBackground() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1.13, 1.18]);
  const atmosphereOpacity = useTransform(scrollYProgress, [0, 0.38, 0.75, 1], [0.25, 0.7, 0.38, 0.68]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02050b]" aria-hidden="true">
      <motion.div
        className="absolute -inset-[7%]"
        style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
        animate={reduceMotion ? undefined : { x: [0, -18, 8, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/illustrations/scopenest-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.34] brightness-[0.48] saturate-[0.72] contrast-[1.18]"
        />
      </motion.div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_44%,transparent_0,rgba(2,5,11,0.16)_24%,rgba(2,5,11,0.72)_68%,#02050b_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,11,0.26),rgba(2,5,11,0.72)_56%,rgba(2,5,11,0.9))] max-lg:bg-[linear-gradient(to_bottom,rgba(2,5,11,0.4),rgba(2,5,11,0.72)_56%,#02050b)]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle,rgba(121,211,255,0.45)_0.7px,transparent_0.8px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />

      <motion.div
        className="absolute -left-[18vw] top-[42%] aspect-square w-[58vw] rounded-full border border-cyan-100/10 shadow-[inset_0_0_80px_rgba(103,213,255,0.035)]"
        style={reduceMotion ? { opacity: 0.3 } : { opacity: atmosphereOpacity }}
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute left-[12%] top-[22%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_22px_rgba(103,213,255,0.9)]"
        animate={reduceMotion ? undefined : { opacity: [0.18, 1, 0.18], scale: [0.7, 1.25, 0.7] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[18%] right-[18%] h-1.5 w-1.5 rounded-full bg-blue-300 shadow-[0_0_18px_rgba(22,140,255,0.85)]"
        animate={reduceMotion ? undefined : { opacity: [0.2, 0.85, 0.2] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />
    </div>
  );
}
