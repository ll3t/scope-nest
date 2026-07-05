"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FormMessage } from "@/components/FormMessage";
import { useLeadFlow } from "@/components/LeadFlowProvider";
import { services } from "@/data/services";
import { validateLead, validateLeadDetails, validateLeadIdea } from "@/lib/validation";
import type { LeadErrors } from "@/types/lead";

export function IdeaForm() {
  const router = useRouter();
  const { lead, hydrated, setField } = useLeadFlow();
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const ideaRef = useRef<HTMLTextAreaElement>(null);
  const serviceRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (hydrated && Object.keys(validateLeadDetails(lead)).length > 0) router.replace("/details");
  }, [hydrated, lead, router]);

  function toggleService(service: string) {
    const next = lead.services.includes(service) ? lead.services.filter((item) => item !== service) : [...lead.services, service];
    setField("services", next);
    setErrors((current) => ({ ...current, services: undefined }));
    if (status === "error") setStatus("idle");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading" || status === "success") return;

    const detailErrors = validateLeadDetails(lead);
    if (Object.keys(detailErrors).length) {
      router.push("/details");
      return;
    }

    const ideaErrors = validateLeadIdea(lead);
    if (Object.keys(ideaErrors).length) {
      setErrors(ideaErrors);
      setStatus("error");
      setServerMessage("راجع الفكرة والخدمات المطلوبة.");
      requestAnimationFrame(() => {
        if (ideaErrors.idea) ideaRef.current?.focus();
        else serviceRef.current?.focus();
      });
      return;
    }

    const allErrors = validateLead(lead);
    if (Object.keys(allErrors).length) {
      setErrors(allErrors);
      return;
    }

    setStatus("loading");
    setServerMessage("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      const result = (await response.json()) as { message?: string; errors?: LeadErrors };
      if (!response.ok) {
        setErrors(result.errors ?? {});
        throw new Error(result.message || "تعذر الإرسال، حاول مرة ثانية.");
      }
      setStatus("success");
      setServerMessage("وصلت فكرتك بنجاح. بنراجعها ونرد عليك قريبًا.");
    } catch (error) {
      setStatus("error");
      setServerMessage(error instanceof Error ? error.message : "تعذر الإرسال، حاول مرة ثانية.");
    }
  }

  if (!hydrated) {
    return <div className="glass-panel h-[42rem] animate-pulse rounded-[2rem]" aria-label="جاري تجهيز النموذج" />;
  }

  return (
    <motion.form onSubmit={handleSubmit} noValidate className="glass-panel rounded-[2rem] p-5 sm:p-9" initial={reduceMotion ? false : { opacity: 0, x: -26 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.12 }}>
      <div>
        <label htmlFor="idea" className="text-sm font-semibold text-[#d9e8fa]">فكرة المشروع</label>
        <textarea ref={ideaRef} id="idea" name="idea" rows={7} value={lead.idea} onChange={(event) => { setField("idea", event.target.value); setErrors((current) => ({ ...current, idea: undefined })); if (status === "error") setStatus("idle"); }} placeholder="اكتب فكرتك أو الخدمة اللي تحتاجها" aria-invalid={Boolean(errors.idea)} aria-describedby={errors.idea ? "idea-error" : undefined} className="field mt-2 min-h-48 resize-y py-4" />
        <div id="idea-error"><FormMessage message={errors.idea} /></div>
      </div>

      <fieldset className="mt-8" aria-invalid={Boolean(errors.services)} aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="text-sm font-semibold text-[#d9e8fa]">الخدمات المطلوبة</legend>
        <p className="mt-1 text-sm text-[var(--muted)]">اختر خدمة واحدة أو أكثر.</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {services.map((service, index) => {
            const selected = lead.services.includes(service);
            return (
              <motion.label key={service} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }} className={`cursor-pointer rounded-2xl border px-4 py-3 text-sm font-medium transition focus-within:ring-2 focus-within:ring-cyan-200/55 focus-within:ring-offset-2 focus-within:ring-offset-[#050812] ${selected ? "border-[var(--cyan)]/70 bg-[var(--brand)] text-white shadow-[0_10px_30px_rgba(22,140,255,0.24)]" : "border-[var(--line)] bg-[#070e19]/80 text-[#bdd0e6] hover:border-[#345a7f]"}`}>
                <input ref={index === 0 ? serviceRef : undefined} type="checkbox" name="services" value={service} checked={selected} onChange={() => toggleService(service)} className="sr-only" />
                {service}
              </motion.label>
            );
          })}
        </div>
        <div id="services-error"><FormMessage message={errors.services} /></div>
      </fieldset>

      <motion.button
        type="submit"
        disabled={status === "loading" || status === "success"}
        whileHover={reduceMotion || status !== "idle" ? undefined : { y: -3 }}
        whileTap={reduceMotion || status !== "idle" ? undefined : { scale: 0.985 }}
        animate={status === "success" && !reduceMotion ? { scale: [1, 1.015, 1] } : undefined}
        className={`focus-ring mt-9 min-h-16 w-full rounded-2xl px-6 text-base font-semibold text-white transition ${status === "success" ? "cursor-default bg-[var(--success)] text-[#04150f]" : "bg-gradient-to-l from-[var(--brand)] via-[#247eea] to-[var(--violet)] shadow-[0_18px_48px_rgba(22,140,255,0.26)] disabled:cursor-wait disabled:opacity-75"}`}
      >
        {status === "loading" ? "جاري الإرسال..." : status === "success" ? "تم الإرسال" : "إرسال الفكرة"}
      </motion.button>

      <AnimatePresence mode="wait">
        {serverMessage ? (
          <motion.div key={`${status}-${serverMessage}`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" aria-live="polite" className="text-center">
            <FormMessage message={serverMessage} tone={status === "success" ? "success" : "error"} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mt-7 text-center">
        <Link href="/details" className="focus-ring rounded-md text-sm text-[var(--muted)] transition hover:text-white">تعديل بياناتك</Link>
      </div>
    </motion.form>
  );
}
