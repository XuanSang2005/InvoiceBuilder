import { FormatMoney } from "../utils/FormatMoney";

export function ItemsTable({ items, setItems, removeItem, currency }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">STT</th>
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Mã SP</th>
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Tên sản phẩm</th>
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">SL</th>
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Đơn giá</th>
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">CK (%)</th>
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Thuế (%)</th>
            <th className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Thành tiền</th>
            <th className="px-3 py-2"></th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={9} className="py-6 text-center text-gray-500">Chưa có sản phẩm nào</td>
            </tr>
          )}

          {items.map((it, idx) => {
            const line = (it.qty || 0) * (it.price || 0);
            const lineDiscount = (line * (it.discount || 0)) / 100;
            const afterDiscount = line - lineDiscount;
            const lineTax = (afterDiscount * (it.tax || 0)) / 100;
            const total = afterDiscount + lineTax;

            return (
              <tr key={it.id} className="border-b">
                <td className="px-3 py-2 align-top">{idx + 1}</td>

                <td className="px-3 py-2 align-top">
                  <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                         value={it.sku}
                         onChange={(e) => setItems(arr => arr.map(x => x.id === it.id ? { ...x, sku: e.target.value } : x))} />
                </td>

                <td className="px-3 py-2 align-top">
                  <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                         value={it.name}
                         onChange={(e) => setItems(arr => arr.map(x => x.id === it.id ? { ...x, name: e.target.value } : x))} />
                </td>

                <td className="px-3 py-2 align-top">
                  <input type="number"
                         className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                         value={it.qty} min={1}
                         onChange={(e) => setItems(arr => arr.map(x => x.id === it.id ? { ...x, qty: Number(e.target.value) } : x))} />
                </td>

                <td className="px-3 py-2 align-top">
                  <input type="number"
                         className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                         value={it.price} min={0}
                         onChange={(e) => setItems(arr => arr.map(x => x.id === it.id ? { ...x, price: Number(e.target.value) } : x))} />
                </td>

                <td className="px-3 py-2 align-top">
                  <input type="number"
                         className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                         value={it.discount} min={0} max={100}
                         onChange={(e) => setItems(arr => arr.map(x => x.id === it.id ? { ...x, discount: Number(e.target.value) } : x))} />
                </td>

                <td className="px-3 py-2 align-top">
                  <input type="number"
                         className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                         value={it.tax} min={0} max={100}
                         onChange={(e) => setItems(arr => arr.map(x => x.id === it.id ? { ...x, tax: Number(e.target.value) } : x))} />
                </td>

                <td className="px-3 py-2 align-top">{FormatMoney(total, currency)}</td>

                <td className="px-3 py-2 align-top">
                  <button onClick={() => removeItem(it.id)} className="text-red-600 hover:underline">Xóa</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
