import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-arabic";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { LeadFlowProvider } from "@/components/LeadFlowProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScopeNest | نحول فكرتك إلى مشروع واضح",
  description: "خدمات بناء المواقع والمتاجر والحلول التقنية. أرسل فكرتك وسنراجع طلبك ونرد عليك بأقرب وقت.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <a href="#main-content" className="focus-ring fixed start-4 top-4 z-[50] -translate-y-24 rounded-xl bg-[#dff6ff] px-4 py-3 font-semibold text-[#03101d] transition focus:translate-y-0">
          تخطي إلى المحتوى
        </a>
        <AnimatedBackground />
        <LeadFlowProvider>
          <div className="relative z-[1] min-h-[100dvh]">{children}</div>
        </LeadFlowProvider>
      </body>
    </html>
  );
}
