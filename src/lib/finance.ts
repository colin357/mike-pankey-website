export const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

export type Row = { year: number; value: number; loan: number; equity: number };

/** Home value vs. a reverse mortgage balance with no payments made. The amount owed is capped at the home's value (non-recourse). */
export function project(home: number, balance: number, growthPct: number, ratePct: number, years = 20): Row[] {
  return Array.from({ length: years + 1 }, (_, year) => {
    const value = home * (1 + growthPct / 100) ** year;
    const loan = Math.min(value, balance * (1 + ratePct / 1200) ** (12 * year));
    return { year, value, loan, equity: value - loan };
  });
}

export function monthlyPI(principal: number, ratePct: number, years: number) {
  const n = years * 12;
  const r = ratePct / 1200;
  return r === 0 ? principal / n : (principal * r) / (1 - (1 + r) ** -n);
}
