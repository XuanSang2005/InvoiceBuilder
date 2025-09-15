export function MetaForm({ meta, setMeta }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
      <h2 className="font-semibold text-lg">Thông tin Hóa đơn</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="Số hóa đơn"
               value={meta.invoiceNo}
               onChange={(e) => setMeta(m => ({ ...m, invoiceNo: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               type="date"
               value={meta.date}
               onChange={(e) => setMeta(m => ({ ...m, date: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="Khách hàng"
               value={meta.customerName}
               onChange={(e) => setMeta(m => ({ ...m, customerName: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="SĐT"
               value={meta.customerPhone}
               onChange={(e) => setMeta(m => ({ ...m, customerPhone: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="Địa chỉ KH"
               value={meta.customerAddress}
               onChange={(e) => setMeta(m => ({ ...m, customerAddress: e.target.value }))} />
        <textarea className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  placeholder="Ghi chú"
                  value={meta.notes}
                  onChange={(e) => setMeta(m => ({ ...m, notes: e.target.value }))} />
      </div>
    </div>
  );
}
