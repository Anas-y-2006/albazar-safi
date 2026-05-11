// Tiny shared helpers. Keep this file dependency-free so it can be imported
// from anywhere (client UI, stores, server-ish helpers) without surprises.

export function classNames(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function formatCurrency(value, currency = 'USD', locale = 'en-US') {
  const amount = Number(value) || 0;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}
