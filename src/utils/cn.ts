export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function formatCurrencyUzs(amount: number, lang: 'uz' | 'ru' | 'en'): string {
  const formatted = new Intl.NumberFormat('en-US').format(amount).replace(/,/g, ' ');
  if (lang === 'uz') return `${formatted} so'm`;
  if (lang === 'ru') return `${formatted} сум`;
  return `${formatted} UZS`;
}
