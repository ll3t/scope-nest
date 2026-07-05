import { BrandHeader } from "@/components/BrandHeader";
import { IdeaForm } from "@/components/IdeaForm";
import { PageTransition } from "@/components/PageTransition";

export default function IdeaPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] pb-14">
      <BrandHeader step={3} showProgress />
      <PageTransition className="section-shell grid gap-10 pt-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:pt-16">
        <div className="max-w-lg lg:sticky lg:top-10">
          <p className="text-sm font-semibold text-[var(--brand)]">آخر خطوة</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.15] tracking-[-0.04em] sm:text-6xl">وش الفكرة؟</h1>
          <p className="mt-5 text-base leading-8 text-[var(--muted)]">اكتبها بطريقتك، وحدد الخدمات اللي تحتاجها. التفاصيل البسيطة تكفينا كبداية.</p>
        </div>
        <IdeaForm />
      </PageTransition>
    </main>
  );
}
