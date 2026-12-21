import { useState } from 'react';
import { X, Info } from 'lucide-react';

export default function ForexBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="border-b border-amber-200 bg-amber-50">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
        <Info className="h-4 w-4 shrink-0 text-amber-700" />
        <p className="flex-1 text-xs leading-5 text-amber-900 sm:text-sm">
          Solar equipment prices and availability can change. Published offers will include source and last-checked information where available.
        </p>
        <button type="button" onClick={() => setDismissed(true)} className="shrink-0 p-1 text-amber-700 hover:text-amber-900" aria-label="Dismiss information">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
