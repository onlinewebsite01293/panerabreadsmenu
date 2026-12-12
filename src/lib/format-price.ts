export function formatPrice(value: unknown): string | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  }

  if (typeof value !== 'string' || !value.trim()) return undefined;
  const price = value.trim();
  const numericValue = Number(price.replace(/[$,\s]/g, ''));

  if (Number.isFinite(numericValue) && numericValue > 0) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: numericValue % 1 === 0 ? 0 : 2,
    }).format(numericValue);
  }

  return price;
}
