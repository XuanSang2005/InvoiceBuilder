import { FormatMoney } from "../utils/FormatMoney";

function Row({ label, value }) {
  return (
    <div className="w-full max-w-md flex items-center justify-between">
      <span className="text-sm text-gray-600">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

export function TotalsBox({ totals, currency }) {
  return (
    <div className="flex flex-col items-end gap-2">
      <Row label="Tạm tính" value={FormatMoney(totals.subtotal, currency)} />
      <Row label="Chiết khấu" value={"- " + FormatMoney(totals.discountTotal, currency)} />
      <Row label="Thuế" value={FormatMoney(totals.taxTotal, currency)} />
      <Row label={<span className="font-semibold">TỔNG CỘNG</span>}
           value={<span className="font-bold">{FormatMoney(totals.grandTotal, currency)}</span>} />
    </div>
  );
}
