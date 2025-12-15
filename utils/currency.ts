// Currency conversion utilities
export type Currency = "USD" | "EUR" | "GBP" | "AUD" | "CAD" | "JPY";

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  AUD: "A$",
  CAD: "C$",
  JPY: "¥",
};

// Mock exchange rates (in production, fetch from API)
const EXCHANGE_RATES: Record<Currency, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  AUD: 1.52,
  CAD: 1.36,
  JPY: 149.5,
};

export function convertCurrency(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency
): number {
  if (fromCurrency === toCurrency) return amount;
  const usdAmount = amount / EXCHANGE_RATES[fromCurrency];
  return usdAmount * EXCHANGE_RATES[toCurrency];
}

export function formatCurrency(amount: number, currency: Currency = "USD"): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  const converted = currency === "USD" ? amount : convertCurrency(amount, "USD", currency);
  
  if (currency === "JPY") {
    return `${symbol}${Math.round(converted).toLocaleString()}`;
  }
  
  return `${symbol}${converted.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function detectUserCurrency(): Currency {
  // Mock: detect from browser or user preference
  // In production, use navigator.language or user settings
  const stored = typeof window !== "undefined" ? localStorage.getItem("preferredCurrency") : null;
  if (stored && Object.keys(CURRENCY_SYMBOLS).includes(stored)) {
    return stored as Currency;
  }
  return "USD";
}

