import React from 'react';
import ProductsSkeleton from '@/components/products/ProductsSkeleton';

export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-[#0B1220] text-white" dir="rtl">
      <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6 lg:px-8">
        {/* Top bar / breadcrumb & sort skeleton */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-[#17263A]/60 p-4">
          <div className="h-6 w-40 animate-pulse rounded-lg bg-white/[0.08]" />
          <div className="flex items-center gap-2">
            <div className="h-9 w-24 animate-pulse rounded-xl bg-white/[0.06] lg:hidden" />
            <div className="h-9 w-36 animate-pulse rounded-xl bg-white/[0.06]" />
          </div>
        </div>

        <div className="flex gap-6">
          {/* Desktop filter sidebar skeleton */}
          <aside className="hidden w-64 shrink-0 space-y-4 rounded-2xl border border-white/[0.06] bg-[#17263A]/60 p-4 lg:block">
            <div className="h-5 w-28 animate-pulse rounded bg-white/[0.08]" />
            <div className="space-y-2.5 pt-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-9 w-full animate-pulse rounded-xl bg-white/[0.05]" />
              ))}
            </div>
            <div className="h-px bg-white/[0.06]" />
            <div className="h-5 w-24 animate-pulse rounded bg-white/[0.08]" />
            <div className="h-10 w-full animate-pulse rounded-xl bg-white/[0.05]" />
          </aside>

          {/* Products grid skeleton */}
          <main className="flex-1">
            <ProductsSkeleton count={8} />
          </main>
        </div>
      </div>
    </div>
  );
}
