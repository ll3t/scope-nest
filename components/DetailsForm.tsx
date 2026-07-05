"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { budgets } from "@/data/services";
import { FormMessage } from "@/components/FormMessage";
import { useLeadFlow } from "@/components/LeadFlowProvider";
import { validateLeadDetails } from "@/lib/validation";
import type { LeadErrors } from "@/types/lead";

export function DetailsForm() {
  const router = useRouter();
  const { lead, hydrated, setField } = useLeadFlow();
  const [errors, setErrors] = useState<LeadErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const budgetRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  function updateField<Key extends "name" | "phone" | "budget">(key: Key, value: string) {
    setField(key, value);
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLeadDetails(lead);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      requestAnimationFrame(() => {
        if (nextErrors.name) nameRef.current?.focus();
        else if (nextErrors.phone) phoneRef.current?.focus();
        else budgetRef.current?.focus();
      });
      return;
    }
    router.push("/idea");
  }

  if (!hydrated) {
    return <div className="glass-panel h-[36rem] animate-pulse rounded-[2rem]" aria-label="جاري تجهيز النموذج" />;
  }

  return (
    <motion.form onSubmit={handleSubmit} noValidate className="glass-panel rounded-[2rem] p-5 sm:p-9" initial={reduceMotion ? false : { opacity: 0, x: -26 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.12 }}>
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-[#d9e8fa]">الاسم</label>
        <input ref={nameRef} id="name" name="name" autoComplete="name" value={lead.name} onChange={(event) => updateField("name", event.target.value)} placeholder="اسمك" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className="field mt-2" />
        <div id="name-error"><FormMessage message={errors.name} /></div>
      </div>

      <div className="mt-6">
        <label htmlFor="phone" className="text-sm font-semibold text-[#d9e8fa]">رقم الجوال</label>
        <input ref={phoneRef} id="phone" name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" value={lead.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="05xxxxxxxx" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} className="field mt-2 text-right" />
        <div id="phone-error"><FormMessage message={errors.phone} /></div>
      </div>

      <fieldset className="mt-8" aria-invalid={Boolean(errors.budget)} aria-describedby={errors.budget ? "budget-error" : undefined}>
        <legend className="text-sm font-semibold text-[#d9e8fa]">الميزانية</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {budgets.map((budget, index) => {
            const selected = lead.budget === budget;
            return (
              <motion.label key={budget} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }} className={`flex min-h-14 cursor-pointer items-center rounded-2xl border px-4 py-3 text-sm transition focus-within:ring-2 focus-within:ring-cyan-200/55 focus-within:ring-offset-2 focus-within:ring-offset-[#050812] ${selected ? "border-[var(--cyan)]/70 bg-[var(--brand-soft)] text-cyan-50 shadow-[inset_0_0_0_1px_rgba(103,213,255,0.14)]" : "border-[var(--line)] bg-[#070e19]/80 text-[#bdd0e6] hover:border-[#345a7f]"}`}>
                <input ref={index === 0 ? budgetRef : undefined} type="radio" name="budget" value={budget} checked={selected} onChange={() => updateField("budget", budget)} className="sr-only" />
                <span className={`ms-3 h-4 w-4 shrink-0 rounded-full ${selected ? "border-[5px] border-[var(--brand)]" : "border-2 border-[#5f7390]"}`} aria-hidden="true" />
                {budget}
              </motion.label>
            );
          })}
        </div>
        <div id="budget-error"><FormMessage message={errors.budget} /></div>
      </fieldset>

      <motion.button type="submit" whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }} className="focus-ring mt-9 min-h-16 w-full rounded-2xl bg-gradient-to-l from-[var(--brand)] via-[#247eea] to-[var(--violet)] px-6 text-base font-semibold text-white shadow-[0_18px_48px_rgba(22,140,255,0.26)]">
        التالي: اكتب فكرتك
      </motion.button>
    </motion.form>
  );
}
