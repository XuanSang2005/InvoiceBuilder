import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

export async function exportExcel({ seller, meta, items }) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Hóa đơn", { views: [{ state: "frozen", ySplit: 1 }] });

  ws.columns = [
    { width: 6 },   // A - STT
    { width: 16 },  // B - Ngày giao hàng
    { width: 70 },  // C - TÊN SẢN PHẨM
    { width: 8 },   // D - ĐVT
    { width: 12 },  // E - SỐ LƯỢNG
    { width: 14 },  // F - ĐƠN GIÁ
    { width: 16 },  // G - THÀNH TIỀN
  ];

  const thin = { style: "thin" };
  const borderAll = (cell) => {
    cell.border = { top: thin, left: thin, right: thin, bottom: thin };
  };
  const moneyFmt = "#,##0";
  const qtyFmt = "0.00";

  // Header
  ws.mergeCells("A1:G1");
  ws.getCell("A1").value = (seller.company || "").toUpperCase();
  ws.getCell("A1").font = { bold: true, size: 14 };
  ws.getCell("A1").alignment = { vertical: "middle", horizontal: "left" };

  ws.mergeCells("A2:G2");
  ws.getCell("A2").value = seller.address || "";

  ws.mergeCells("C3:E3");
  ws.getCell("C3").value = "HÓA ĐƠN BÁN HÀNG";
  ws.getCell("C3").font = { bold: true, size: 16 };
  ws.getCell("C3").alignment = { vertical: "middle", horizontal: "center" };

  ws.mergeCells("A4:G4");
  ws.getCell("A4").value = `Khách hàng: ${meta.customerName || ""}`;
  ws.mergeCells("A5:G5");
  ws.getCell("A5").value = `SĐT: ${meta.customerPhone || ""}`;
  ws.mergeCells("A6:G6");
  ws.getCell("A6").value = `Địa chỉ: ${meta.customerAddress || ""}`;

  // Table header
  const headerRow = ws.getRow(7);
  headerRow.height = 26;
  headerRow.values = ["STT","Ngày giao hàng","TÊN SẢN PHẨM","ĐVT","SỐ\nLƯỢNG","ĐƠN\nGIÁ","THÀNH\nTIỀN"];
  headerRow.eachCell((c) => {
    c.font = { bold: true };
    c.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
    borderAll(c, true);
  });

  // Lines
  let rowIdx = 8;
  items.forEach((it, i) => {
    const line = (Number(it.qty) || 0) * (Number(it.price) || 0);
    const r = ws.getRow(rowIdx++);
    r.height = 22;
    r.values = [
      i + 1,
      meta.date,
      it.name,
      it.unit || "m",
      Number(it.qty) || 0,
      Number(it.price) || 0,
      line,
    ];
    r.getCell(1).alignment = { horizontal: "center", vertical: "middle" };
    r.getCell(2).alignment = { horizontal: "left", vertical: "middle" };
    r.getCell(4).alignment = { horizontal: "center", vertical: "middle" };
    r.getCell(5).numFmt = qtyFmt;
    r.getCell(6).numFmt = moneyFmt;
    r.getCell(7).numFmt = moneyFmt;
    r.eachCell((c) => borderAll(c));
  });

  // Total row
  const totalRow = ws.getRow(rowIdx++);
  ws.mergeCells(`A${totalRow.number}:F${totalRow.number}`);
  totalRow.getCell(1).value = "Tổng số tiền còn phải thanh toán:";
  totalRow.getCell(1).font = { bold: true };
  totalRow.getCell(1).alignment = { horizontal: "center", vertical: "middle" };

  const grand = items.reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.price) || 0), 0);
  totalRow.getCell(7).value = grand;
  totalRow.getCell(7).numFmt = moneyFmt;
  totalRow.getCell(7).alignment = { horizontal: "right", vertical: "middle" };
  totalRow.getCell(7).font = { bold: true };
  for (let c = 1; c <= 7; c++) borderAll(totalRow.getCell(c), true);

  // Footer & signatures
  const footerStart = totalRow.number + 2;
  ws.getCell(`A${footerStart}`).value = "Tổng tiền:";
  ws.getCell(`A${footerStart}`).font = { italic: true, bold: true };

  const signRow = footerStart + 2;
  ws.getCell(`C${signRow}`).value = "Khách hàng";
  ws.getCell(`C${signRow}`).font = { bold: true };

  ws.mergeCells(`E${signRow}:G${signRow}`);
  ws.getCell(`E${signRow}`).value = `Ngày ${new Date(meta.date).toLocaleDateString("vi-VN")}`;
  ws.getCell(`E${signRow}`).alignment = { horizontal: "center" };
  ws.getCell(`E${signRow}`).font = { italic: true };

  const sellerRow = signRow + 1;
  ws.mergeCells(`E${sellerRow}:G${sellerRow}`);
  ws.getCell(`E${sellerRow}`).value = "Người bán hàng";
  ws.getCell(`E${sellerRow}`).alignment = { horizontal: "center" };
  ws.getCell(`E${sellerRow}`).font = { bold: true };

  const nameRow = sellerRow + 3;
  ws.mergeCells(`E${nameRow}:G${nameRow}`);
  ws.getCell(`E${nameRow}`).value = "Trương Xuân Quang";
  ws.getCell(`E${nameRow}`).alignment = { horizontal: "center" };

  const buf = await wb.xlsx.writeBuffer();
  saveAs(new Blob([buf]), `HoaDon_${meta.invoiceNo || "HD"}_${meta.date}.xlsx`);
}
