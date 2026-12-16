// Deterministic formatters so server-rendered text never depends on the host locale.
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${months[(month ?? 1) - 1]} ${day}, ${year}`;
}

export function formatPrice(value: number): string {
  return `$${value.toLocaleString("en-US")}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

export function bedsLabel(beds: number): string {
  return `${beds} ${beds === 1 ? "bedroom" : "bedrooms"}`;
}

export function bathsLabel(fullBaths: number, halfBaths: number): string {
  const total = fullBaths + halfBaths * 0.5;
  const label = Number.isInteger(total) ? String(total) : total.toFixed(1);
  return `${label} ${total === 1 ? "bathroom" : "bathrooms"}`;
}
