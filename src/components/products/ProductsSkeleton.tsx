'use client';

import React from 'react';

interface ProductsSkeletonProps {
  count?: number;
}

export default function ProductsSkeleton({ count = 8 }: ProductsSkeletonProps) {
  return (
    <div
      aria-label="در حال بارگذاری محصولات"
      aria-busy="true"
      className="grid grid-cols-2 gap-2.5 min-[360px]:gap-3 min-[560px]:grid-cols-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#17263A]/80 p-2.5 sm:p-3.5"
        >
          {/* Image placeholder */}
          <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-xl bg-[#0B1220]/80">
            <div className="h-full w-full animate-pulse bg-gradient-to-br from-[#1e314a]/60 via-[#253b59]/40 to-[#1e314a]/60" />
          </div>

          {/* Category / badge */}
          <div className="mb-2 h-3.5 w-16 animate-pulse rounded-md bg-[#FFC83D]/15" />

          {/* Title lines */}
          <div className="mb-1.5 h-4 w-full animate-pulse rounded-md bg-white/[0.08]" />
          <div className="mb-4 h-4 w-2/3 animate-pulse rounded-md bg-white/[0.06]" />

          {/* Price & button row */}
          <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-white/[0.05]">
            <div className="flex flex-col gap-1">
              <div className="h-3 w-12 animate-pulse rounded bg-white/[0.05]" />
              <div className="h-4 w-20 animate-pulse rounded bg-[#FFC83D]/20" />
            </div>
            <div className="h-8 w-8 shrink-0 animate-pulse rounded-xl bg-[#FFC83D]/20 sm:h-9 sm:w-9" />
          </div>
        </div>
      ))}
    </div>
  );
}
