export function FormatMoney(n, currency = "VND") {
  return (Number(n) || 0).toLocaleString(undefined, {
    style: "currency",
    currency: currency,
    maximumFractionDigits: currency === "VND" ? 0 : 2,
  });
}
