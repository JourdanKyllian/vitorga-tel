import { fr } from '@/i18n/fr';

const dayMonth =new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' });
const hectares = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

export function formatTime(date: Date) {
  return `${date.getHours()}h${String(date.getMinutes()).padStart(2, '0')}`;
}

export function dayOffset(date: Date, now: Date) {
  const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((start(now) - start(date)) / 86_400_000);
}

export function formatDayMonth(date: Date) {
  return dayMonth.format(date);
}

export function formatDay(date: Date, now: Date) {
  const offset = dayOffset(date, now);
  if (offset === 0) {
    return fr.common.today;
  }
  if (offset === 1) {
    return fr.common.yesterday;
  }
  return formatDayMonth(date);
}

export function formatHectares(value: number) {
  return `${hectares.format(value)} ha`;
}
