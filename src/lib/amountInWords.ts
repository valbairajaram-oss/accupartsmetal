import { toWords } from 'number-to-words';

export function amountInWords(amount: number): string {
  if (!amount || isNaN(amount)) return 'Zero Rupees Only';

  const rounded = Math.round(amount);
  const words = toWords(rounded)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return `${words} Rupees Only`;
}
