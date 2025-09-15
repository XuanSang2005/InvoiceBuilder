export function ItemForm({ draft, setDraft, addItem }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-8 gap-3">
      <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
             placeholder="Mã SP"
             value={draft.sku}
             onChange={(e) => setDraft(d => ({ ...d, sku: e.target.value }))} />
      <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
             placeholder="Tên sản phẩm"
             value={draft.name}
             onChange={(e) => setDraft(d => ({ ...d, name: e.target.value }))} />
      <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
             placeholder="Đơn vị Tính"
             value={draft.unit}
             onChange={(e) => setDraft(d => ({ ...d, unit: e.target.value }))} />
      <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
             type="number" placeholder="SL"
             value={draft.qty}
             onChange={(e) => setDraft(d => ({ ...d, qty: e.target.value }))} />
      <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
             type="number" min={0} placeholder="Đơn giá"
             value={draft.price}
             onChange={(e) => setDraft(d => ({ ...d, price: e.target.value }))} />
      <button onClick={addItem}
              className="rounded-xl bg-indigo-600 text-white px-4 py-2 shadow hover:bg-indigo-700 active:bg-indigo-800">
        Thêm
      </button>
    </div>
  );
}
