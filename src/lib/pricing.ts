import { monthlyRate, regularRate } from '../data/business';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const dollars = (cents: number) => currency.format(cents / 100);
export const priceLabel = (cents: number) => dollars(cents).replace(/\.00$/, '');

export function estimateParking(mode: 'hourly' | 'monthly', duration: string): number | null {
  if (!/^\d+$/.test(duration)) return null;
  const quantity = Number(duration);
  const max = mode === 'hourly' ? 24 : 12;
  if (!Number.isSafeInteger(quantity) || quantity > max) return null;
  return quantity * (mode === 'hourly' ? regularRate.cents : monthlyRate.cents);
}
