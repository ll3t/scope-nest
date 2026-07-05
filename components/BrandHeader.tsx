import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { FlowProgress } from "@/components/FlowProgress";

export function BrandHeader({ step, showProgress = false }: { step?: 1 | 2 | 3; showProgress?: boolean }) {
  return (
    <header className="section-shell flex min-h-24 items-center justify-between gap-6 border-b border-[#17304d]/70 py-5">
      <Link href="/" aria-label="العودة إلى ScopeNest" className="focus-ring shrink-0 rounded-xl">
        <BrandLogo priority />
      </Link>
      {showProgress && step ? <FlowProgress step={step} /> : <span className="hidden text-sm text-[var(--muted)] sm:block">نبني مشروعك بنطاق واضح</span>}
    </header>
  );
}
