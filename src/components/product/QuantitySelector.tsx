'use client';

import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (nextQuantity: number) => void;
  min?: number;
  max?: number | null;
  disabled?: boolean;
  className?: string;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onChange,
  min = 1,
  max = null,
  disabled = false,
  className = '',
}) => {
  const canDecrease = !disabled && quantity > min;
  const canIncrease = !disabled && (max === null || max === undefined || quantity < max);

  const handleDecrease = () => {
    if (canDecrease) {
      onChange(Math.max(min, quantity - 1));
    }
  };

  const handleIncrease = () => {
    if (canIncrease) {
      const next = max !== null && max !== undefined ? Math.min(max, quantity + 1) : quantity + 1;
      onChange(next);
    }
  };

  return (
    <div
      className={`inline-flex items-center justify-between rounded-xl bg-navy-900/80 sm:bg-navy-800/90 border border-white/[0.08] p-0.5 sm:p-1 h-11 sm:h-12 ${className}`}
    >
      <button
        type="button"
        onClick={handleDecrease}
        disabled={!canDecrease}
        aria-label="کاهش تعداد"
        className="flex h-9 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-slate-200 hover:bg-navy-700 hover:text-white active:scale-95 transition-all disabled:opacity-35 disabled:pointer-events-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
      >
        <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
      </button>

      <span
        aria-live="polite"
        aria-label={`تعداد: ${quantity}`}
        className="min-w-[24px] sm:min-w-[40px] text-center text-sm sm:text-base font-DanaDemiBold text-white select-none"
      >
        {quantity.toLocaleString('fa-IR')}
      </span>

      <button
        type="button"
        onClick={handleIncrease}
        disabled={!canIncrease}
        aria-label="افزایش تعداد"
        className="flex h-9 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-slate-200 hover:bg-navy-700 hover:text-white active:scale-95 transition-all disabled:opacity-35 disabled:pointer-events-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
      >
        <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
      </button>
    </div>
  );
};

export default QuantitySelector;
