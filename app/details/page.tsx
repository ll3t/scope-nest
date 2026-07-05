import { BrandHeader } from "@/components/BrandHeader";
import { DetailsForm } from "@/components/DetailsForm";
import { PageTransition } from "@/components/PageTransition";

export default function DetailsPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] pb-14">
      <BrandHeader step={2} showProgress />
      <PageTransition className="section-shell grid gap-10 pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:pt-16">
        <div className="max-w-lg lg:sticky lg:top-10">
          <p className="text-sm font-semibold text-[var(--brand)]">نبدأ بالأساسيات</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.15] tracking-[-0.04em] sm:text-6xl">عرّفنا عليك.</h1>
          <p className="mt-5 text-base leading-8 text-[var(--muted)]">ثلاث معلومات فقط تساعدنا نفهم حجم المشروع ونجهز الرد المناسب.</p>
        </div>
        <DetailsForm />
      </PageTransition>
    </main>
  );
}
