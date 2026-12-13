'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeft, Home } from 'lucide-react';

interface ProductBreadcrumbProps {
  category?: string | null;
  productName: string;
}

const ProductBreadcrumb: React.FC<ProductBreadcrumbProps> = ({
  category,
  productName,
}) => {
  return (
    <nav
      aria-label="مسیر راهنما"
      className="flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-sm text-slate-400 overflow-x-auto no-scrollbar py-0.5 sm:py-1"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-slate-400 hover:text-gold-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60 rounded"
      >
        <Home className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
        <span>خانه</span>
      </Link>

      <ChevronLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-600 shrink-0" aria-hidden="true" />

      <Link
        href="/products"
        className="text-slate-400 hover:text-gold-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60 rounded"
      >
        فروشگاه
      </Link>

      {category && (
        <>
          <ChevronLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
          <Link
            href={`/products?category=${encodeURIComponent(category)}`}
            className="text-slate-400 hover:text-gold-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60 rounded"
          >
            {category}
          </Link>
        </>
      )}

      <ChevronLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-600 shrink-0" aria-hidden="true" />

      <span
        aria-current="page"
        className="text-slate-200 font-DanaMedium truncate max-w-[180px] sm:max-w-[280px] md:max-w-md"
      >
        {productName}
      </span>
    </nav>
  );
};

export default ProductBreadcrumb;
