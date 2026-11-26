const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const numberFormatter = new Intl.NumberFormat("id-ID");

export function formatDate(iso: string) {
  return dateFormatter.format(new Date(iso));
}

export function formatDateRange(start: string, end: string) {
  if (start === end) return formatDate(start);
  return `${formatDate(start)} — ${formatDate(end)}`;
}

export function formatFee(amount: number, currency: "IDR" = "IDR") {
  if (amount === 0) return "Gratis";
  return `${currency} ${numberFormatter.format(amount)}`;
}

export function formatQuota(registered: number, max: number | null) {
  if (max === null) return `${numberFormatter.format(registered)} peserta`;
  return `${numberFormatter.format(registered)} / ${numberFormatter.format(max)} peserta`;
}

export function formatCount(value: number) {
  return numberFormatter.format(value);
}
