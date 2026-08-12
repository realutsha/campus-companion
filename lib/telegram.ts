const TELEGRAM_USERNAME = "campuscompanion";

export function createTelegramOrderLink(message?: string): string {
  const base = `https://t.me/${TELEGRAM_USERNAME}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
