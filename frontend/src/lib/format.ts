export function formatCurrency(value: number): string {
  if (value === 0) return "₹0";
  const abs = Math.abs(value);
  if (abs >= 100000) {
    return `₹${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 1)}L`;
  }
  if (abs >= 1000) {
    return `₹${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  }
  return `₹${value.toLocaleString("en-IN")}`;
}

export function formatFull(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}
