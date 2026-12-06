export type Item = { name: string; price: number; qty: number };

export function subtotal(items: Item[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function applyDiscount(price: number, pct: number): number {
  return price * (1 - pct / 100);
}

export function total(items: Item[], discountPct = 0): number {
  return applyDiscount(subtotal(items), discountPct);
}
