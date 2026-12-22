import { formatPrice } from "@/lib/format";

/** Sticky total and one action. Takes the place of the bottom navigation on mobile. */
export function PurchaseBar({ total, children }: { total: number; children: React.ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t border-line bg-white px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-bar md:hidden">
      <p className="shrink-0 leading-tight">
        <span className="block text-[14px]">Total</span>
        <span className="text-[20px] font-bold">{formatPrice(total)}</span>
      </p>
      {children}
    </div>
  );
}

export const purchaseButton =
  "press flex min-h-13 items-center justify-center gap-2 rounded-full bg-action px-5 text-center leading-tight font-semibold text-white hover:bg-action-dark";
