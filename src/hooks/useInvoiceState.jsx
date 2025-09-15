import { useState } from "react";

export function useInvoiceState() {
  const [currency, setCurrency] = useState("VND");

  const [seller, setSeller] = useState({
    company: "Đại Lý Gạch Men Quang Phát",
    address: "57 Phạm Thận Duật, Thạnh Mỹ Lợi, Thủ Đức",
    phone: "0935200880",
    taxCode: "",
  });

  const [meta, setMeta] = useState({
    invoiceNo: "INV-001",
    date: new Date().toISOString().slice(0, 10),
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    notes: "",
  });

  const [items, setItems] = useState([]);
  const [draft, setDraft] = useState({
    sku: "", name: "", unit: "", qty: 1, price: 0,
  });

  const addItem = () => {
    if (!draft.name || Number(draft.qty) <= 0) return;
    setItems(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        sku: (draft.sku || "").trim(),
        name: (draft.name || "").trim(),
        unit: (draft.unit || "").trim(),
        qty: Number(draft.qty) || 0,
        price: Number(draft.price) || 0,
        tax: 0,
        discount: 0,
      },
    ]);
    setDraft({ sku: "", name: "", unit: "", qty: 1, price: 0 });
  };

  const removeItem = (id) => setItems(prev => prev.filter(x => x.id !== id));

  return {
    currency, setCurrency,
    seller, setSeller,
    meta, setMeta,
    items, setItems,
    draft, setDraft,
    addItem, removeItem,
  };
}
