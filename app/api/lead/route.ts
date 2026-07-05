import { NextResponse } from "next/server";
import { sendLeadToDiscord } from "@/lib/discord";
import { normalizeLead, validateLead } from "@/lib/validation";
import type { LeadPayload } from "@/types/lead";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json({ message: "بيانات الطلب غير صالحة." }, { status: 400 });
    }

    const candidate = body as Partial<LeadPayload>;
    const lead: LeadPayload = {
      name: typeof candidate.name === "string" ? candidate.name : "",
      phone: typeof candidate.phone === "string" ? candidate.phone : "",
      idea: typeof candidate.idea === "string" ? candidate.idea : "",
      budget: typeof candidate.budget === "string" ? candidate.budget : "",
      services: Array.isArray(candidate.services)
        ? candidate.services.filter((service): service is string => typeof service === "string")
        : [],
    };

    const normalized = normalizeLead(lead);
    const errors = validateLead(normalized);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ message: "راجع البيانات المطلوبة.", errors }, { status: 422 });
    }

    await sendLeadToDiscord(normalized);
    return NextResponse.json({ message: "وصل طلبك بنجاح." }, { status: 200 });
  } catch (error) {
    console.error("Lead submission failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ message: "تعذر الإرسال، حاول مرة ثانية." }, { status: 500 });
  }
}
