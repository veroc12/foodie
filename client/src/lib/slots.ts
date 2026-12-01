const fmt = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;

export const TIME_SLOTS: string[] = Array.from({ length: 20 }, (_, i) => {
  const start = 12 * 60 + i * 30;
  return `${fmt(start)} - ${fmt(start + 30)}`;
});