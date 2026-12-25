import React from 'react';
import { Info } from 'lucide-react';

export const TransparencyBanner: React.FC = () => {
  return (
    <div
      role="note"
      className="break-inside-avoid flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:text-sm"
    >
      <Info
        className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
        strokeWidth={2}
        aria-hidden="true"
      />
      <p>
        <span className="font-semibold text-amber-950">Ön Fizibilite Tahmin Bandı</span>
        {' — '}
        Bu portaldaki CAPEX, birim maliyet, satış fiyatı ve kâr marjı aralıkları makine proforma
        teklifleri alınmadan önceki ön fizibilite tahminleridir.
      </p>
    </div>
  );
};
