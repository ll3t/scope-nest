import type { LeadPayload } from "@/types/lead";

function safeField(value: string, max = 1024) {
  return value.length > max ? `${value.slice(0, max - 3)}...` : value;
}

export async function sendLeadToDiscord(lead: LeadPayload) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl || webhookUrl === "ضع_رابط_الديسكورد_هنا") {
    throw new Error("Discord webhook is not configured");
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [
        {
          title: "طلب جديد من الموقع",
          color: 0x1769e0,
          fields: [
            { name: "الاسم", value: safeField(lead.name), inline: true },
            { name: "رقم الجوال", value: safeField(lead.phone), inline: true },
            { name: "الخدمة المطلوبة", value: safeField(lead.services.join("، ")) },
            { name: "الميزانية", value: safeField(lead.budget), inline: true },
            { name: "فكرة المشروع", value: safeField(lead.idea) },
            { name: "المصدر", value: "Landing Page", inline: true },
            { name: "وقت الإرسال", value: new Intl.DateTimeFormat("ar-SA", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Riyadh" }).format(new Date()) },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Discord webhook failed with status ${response.status}`);
  }
}
