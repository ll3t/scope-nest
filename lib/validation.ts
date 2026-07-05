import { budgets, services } from "@/data/services";
import type { LeadErrors, LeadPayload } from "@/types/lead";

const phonePattern = /^(?:05\d{8}|9665\d{8}|\+9665\d{8})$/;

export function validateLeadDetails(input: LeadPayload): LeadErrors {
  const errors: LeadErrors = {};
  const name = input.name.trim();
  const phone = input.phone.replace(/[\s-]/g, "");

  if (!name) errors.name = "اكتب اسمك.";
  else if (name.length > 80) errors.name = "الاسم أطول من اللازم.";

  if (!phone) errors.phone = "اكتب رقم الجوال.";
  else if (!phonePattern.test(phone)) errors.phone = "اكتب رقمًا بصيغة 05xxxxxxxx أو 9665xxxxxxxx.";

  if (!input.budget) errors.budget = "اختر الميزانية المناسبة.";
  else if (!budgets.includes(input.budget as (typeof budgets)[number])) errors.budget = "اختيار الميزانية غير صالح.";

  return errors;
}

export function validateLeadIdea(input: LeadPayload): LeadErrors {
  const errors: LeadErrors = {};
  const idea = input.idea.trim();

  if (!idea) errors.idea = "اكتب فكرة المشروع أو الخدمة المطلوبة.";
  else if (idea.length > 2000) errors.idea = "اختصر الفكرة إلى 2000 حرف كحد أقصى.";

  if (!input.services.length) errors.services = "اختر خدمة واحدة على الأقل.";
  else if (input.services.some((service) => !services.includes(service as (typeof services)[number]))) {
    errors.services = "يوجد اختيار خدمة غير صالح.";
  }

  return errors;
}

export function validateLead(input: LeadPayload): LeadErrors {
  return { ...validateLeadDetails(input), ...validateLeadIdea(input) };
}

export function normalizeLead(input: LeadPayload): LeadPayload {
  return {
    name: input.name.trim(),
    phone: input.phone.replace(/[\s-]/g, ""),
    idea: input.idea.trim(),
    budget: input.budget,
    services: [...new Set(input.services)],
  };
}
