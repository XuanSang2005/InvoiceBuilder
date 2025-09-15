import React from "react";
import {useInvoiceState} from "../hooks/useInvoiceState";
import {useInvoiceTotals} from "../hooks/useInvoiceTotals";
import { exportExcel } from "../lib/ExportExcel";

import {SellerForm} from "../components/SellerForm";
import {MetaForm} from "../components/MetaForm";
import {ItemForm} from "../components/ItemForm";
import {ItemsTable} from "../components/ItemsTable";
import {TotalsBox} from "../components/TotalsBox";

// import "./styles/invoice.css"; // nếu bạn tạo file css riêng

export default function InvoiceBuilder() {
  const {
    currency, setCurrency,
    seller, setSeller,
    meta, setMeta,
    items, setItems,
    draft, setDraft,
    addItem, removeItem,
  } = useInvoiceState();

  const totals = useInvoiceTotals(items);

  const handleExportExcel = async () => {
    await exportExcel({ seller, meta, items });
  };

  return (
    <div className="min-h-screen w-full bg-neutral-50 text-slate-800 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Hệ thống tạo Hóa đơn</h1>
          <div className="flex items-center gap-2">
            <label className="text-sm">Tiền tệ</label>
            <select
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option>VND</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
            <button onClick={handleExportExcel}
                    className="rounded-xl bg-indigo-600 text-white px-4 py-2 shadow hover:bg-indigo-700 active:bg-indigo-800">
              Xuất Excel
            </button>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SellerForm seller={seller} setSeller={setSeller} />
          <MetaForm meta={meta} setMeta={setMeta} />
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-5 space-y-5">
          <h2 className="font-semibold text-lg">Thêm sản phẩm</h2>
          <ItemForm draft={draft} setDraft={setDraft} addItem={addItem} />

          <ItemsTable
            items={items}
            setItems={setItems}
            removeItem={removeItem}
            currency={currency}
          />

          <TotalsBox totals={totals} currency={currency} />
        </section>
      </div>
    </div>
  );
}
