export function SellerForm({ seller, setSeller }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
      <h2 className="font-semibold text-lg">Thông tin Công ty</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="Tên công ty"
               value={seller.company}
               onChange={(e) => setSeller(s => ({ ...s, company: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="Mã số thuế"
               value={seller.taxCode || ""}
               onChange={(e) => setSeller(s => ({ ...s, taxCode: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="Địa chỉ"
               value={seller.address}
               onChange={(e) => setSeller(s => ({ ...s, address: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
               placeholder="Điện thoại"
               value={seller.phone}
               onChange={(e) => setSeller(s => ({ ...s, phone: e.target.value }))} />
      </div>
    </div>
  );
}
