"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BrandHeader } from "@/components/BrandHeader";
import { ContactActions } from "@/components/ContactActions";
import { RadarField } from "@/components/RadarField";
import { services } from "@/data/services";

const stages = [
  { title: "نلتقط الإشارة", text: "نقرأ الفكرة كما هي، بدون تعقيد." },
  { title: "نحدد النطاق", text: "نحوّل المطلوب إلى حدود واضحة." },
  { title: "نبني النظام", text: "تصميم وتنفيذ يخدم الهدف مباشرة." },
  { title: "نطلق المشروع", text: "تسليم مرتب وجاهز للنمو." },
];

export function IntroExperience() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const stagesRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const { scrollYProgress: stagesProgress } = useScroll({ target: stagesRef, offset: ["start 75%", "end 35%"] });
  const heroCopyY = useTransform(heroProgress, [0, 1], [0, 90]);
  const heroCopyOpacity = useTransform(heroProgress, [0, 0.72, 1], [1, 0.7, 0]);
  const radarY = useTransform(heroProgress, [0, 1], [0, -75]);
  const radarScale = useTransform(heroProgress, [0, 1], [1, 0.86]);

  return (
    <main id="main-content" className="overflow-hidden">
      <motion.div
        className="fixed inset-x-0 top-0 z-[30] h-px origin-right bg-cyan-200/80 shadow-[0_0_12px_rgba(103,213,255,0.5)]"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />
      <BrandHeader step={1} showProgress />

      <section ref={heroRef} className="section-shell grid min-h-[calc(100dvh-96px)] items-center gap-8 py-10 lg:grid-cols-[1.02fr_0.98fr] lg:py-12">
        <motion.div
          className="relative z-[2] max-w-3xl"
          style={reduceMotion ? undefined : { y: heroCopyY, opacity: heroCopyOpacity }}
          initial={reduceMotion ? false : { opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-wide text-cyan-100/70">
            <span className="h-px w-10 bg-cyan-200/50" />
            ScopeNest للخدمات الرقمية
          </div>
          <h1 className="max-w-4xl text-[clamp(2.35rem,6vw,5.8rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-[#f3f8ff]">
            نلتقط الفكرة.
            <span className="block text-cyan-100/80">ونبني لها مكانًا.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-9 text-[#9eb0c7] sm:text-xl">
            موقع، متجر، أو حل تقني. نحدد نطاقه ونبنيه كمنظومة واضحة وجاهزة للعمل.
          </p>
          <motion.div className="mt-10 inline-flex" whileHover={reduceMotion ? undefined : { y: -4 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
            <Link href="/details" className="focus-ring group relative inline-flex min-h-16 items-center justify-center overflow-hidden rounded-2xl border border-cyan-100/25 bg-[#0a75bd]/75 px-9 text-base font-semibold text-white shadow-[0_18px_56px_rgba(0,105,170,0.28)] backdrop-blur-xl">
              <motion.span className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-18deg] bg-white/20 blur-md" animate={reduceMotion ? undefined : { x: [0, 520] }} transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }} />
              <span className="relative">ابدأ مشروعك</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div className="relative z-[1] lg:-ms-10" style={reduceMotion ? undefined : { y: radarY, scale: radarScale }}>
          <RadarField />
        </motion.div>
      </section>

      <section ref={stagesRef} className="relative border-y border-cyan-100/8 bg-[#020710]/58 py-24 backdrop-blur-sm sm:py-32" aria-labelledby="stages-title">
        <div className="section-shell">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.65 }}>
            <p className="text-sm font-semibold text-cyan-100/65">من الإشارة إلى الإطلاق</p>
            <h2 id="stages-title" className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.045em] text-[#edf6ff] sm:text-5xl">مسار واحد. كل خطوة لها معنى.</h2>
          </motion.div>

          <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-5">
            <div className="absolute left-[8%] right-[8%] top-3 hidden h-px bg-gradient-to-r from-transparent via-cyan-200/28 to-transparent md:block" />
            <motion.div className="absolute left-[8%] right-[8%] top-3 hidden h-px origin-right bg-cyan-100/70 shadow-[0_0_14px_rgba(103,213,255,0.45)] md:block" style={{ scaleX: stagesProgress }} />
            {stages.map((stage, index) => (
              <motion.article key={stage.title} className="relative" initial={reduceMotion ? false : { opacity: 0, y: 52, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.72, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}>
                <motion.span className="relative z-[1] block h-6 w-6 rounded-full border border-cyan-100/35 bg-[#06101d] shadow-[0_0_25px_rgba(103,213,255,0.16)]" animate={reduceMotion ? undefined : { boxShadow: ["0 0 10px rgba(103,213,255,.08)", "0 0 30px rgba(103,213,255,.28)", "0 0 10px rgba(103,213,255,.08)"] }} transition={{ duration: 3.4, repeat: Infinity, delay: index * 0.5 }}>
                  <span className="absolute inset-[7px] rounded-full bg-cyan-100/75" />
                </motion.span>
                <span className="mt-7 block font-mono text-xs tracking-[0.18em] text-cyan-100/40">0{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-[#eaf5ff]">{stage.title}</h3>
                <p className="mt-3 max-w-[16rem] text-sm leading-7 text-[var(--muted)]">{stage.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-24 sm:py-32" aria-labelledby="services-title">
        <motion.div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]" initial={reduceMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}>
          <div>
            <p className="text-sm font-semibold text-cyan-100/65">مجال الإشارة</p>
            <h2 id="services-title" className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-[#edf6ff] sm:text-5xl">كل ما يحتاجه مشروعك ليظهر.</h2>
            <p className="mt-5 max-w-md text-base leading-8 text-[var(--muted)]">اختر خدمة واحدة أو اجمع أكثر من مسار في طلب واحد.</p>
          </div>

          <div className="border-t border-cyan-100/12 [perspective:900px]">
            {services.map((service, index) => (
              <motion.div key={service} className="group flex items-center justify-between border-b border-cyan-100/8 py-4 sm:py-5" initial={reduceMotion ? false : { opacity: 0, x: -42, rotateX: -8 }} whileInView={{ opacity: 1, x: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.65 }} transition={{ duration: 0.65, delay: (index % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}>
                <span className="text-base font-medium text-[#cbd9e9] transition group-hover:translate-x-[-6px] group-hover:text-cyan-50">{service}</span>
                <span className="font-mono text-xs tracking-wider text-cyan-100/25">{String(index + 1).padStart(2, "0")}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-shell pb-24 sm:pb-32">
        <motion.div className="relative overflow-hidden rounded-[2rem] border border-cyan-100/12 bg-[#030a14]/72 p-8 shadow-[0_35px_90px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-14" initial={reduceMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
          <motion.div className="absolute -left-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-cyan-100/10" animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.25, 0.6, 0.25] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#f1f8ff] sm:text-5xl">أرسل الإشارة الأولى.</h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">ابدأ ببياناتك، وبعدها اكتب الفكرة في صفحة مستقلة وواضحة.</p>
            <Link href="/details" className="focus-ring mt-8 inline-flex min-h-14 items-center rounded-2xl border border-cyan-100/20 bg-cyan-100/[0.06] px-7 font-semibold text-cyan-50 transition hover:border-cyan-100/40 hover:bg-cyan-100/[0.1] active:scale-[0.98]">التالي: بياناتك</Link>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-cyan-100/8 bg-[#02060d]/65 py-8 backdrop-blur-xl">
        <div className="section-shell flex flex-col items-center justify-between gap-5 sm:flex-row">
          <p className="text-sm text-[var(--muted)]">ScopeNest. نلتقط الفكرة ونبني نطاقها.</p>
          <ContactActions />
        </div>
      </footer>
    </main>
  );
}
