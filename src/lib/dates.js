// Dates are stored as local YYYY-MM-DD and shown in the current language.
export function today(now = new Date()) {
  const two = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

export function dateParts(iso, lang) {
  const [year, month, day] = iso.split('-').map(Number);
  return {
    day: String(day),
    month: new Intl.DateTimeFormat(`${lang}-IN`, { month: 'short' }).format(new Date(year, month - 1, day)),
  };
}

export function shortDate(iso, lang) {
  const { day, month } = dateParts(iso, lang);
  return `${day} ${month}`;
}
