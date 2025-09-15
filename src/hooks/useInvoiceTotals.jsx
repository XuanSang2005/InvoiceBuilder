import { useMemo } from "react";

export function useInvoiceTotals(items) {
  return useMemo(() => {
    let subtotal = 0;
    let discountTotal = 0;
    let taxTotal = 0;

    for (const it of items) {
      const line = (it.qty || 0) * (it.price || 0);
      const lineDiscount = (line * (it.discount || 0)) / 100;
      const afterDiscount = line - lineDiscount;
      const lineTax = (afterDiscount * (it.tax || 0)) / 100;

      subtotal += line;
      discountTotal += lineDiscount;
      taxTotal += lineTax;
    }
    const grandTotal = subtotal - discountTotal + taxTotal;
    return { subtotal, discountTotal, taxTotal, grandTotal };
  }, [items]);
}