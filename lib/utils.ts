import { format, addDays, isBefore, startOfDay } from "date-fns";

export function generateConfirmationCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `DR-2026-${num}`;
}

export function formatDate(date: Date): string {
  return format(date, "EEEE, MMMM d, yyyy");
}

export function formatDateShort(date: Date): string {
  return format(date, "MMM d, yyyy");
}

export function isPastDate(date: Date): boolean {
  return isBefore(date, startOfDay(new Date()));
}

export function getAvailableDates(): Date[] {
  const dates: Date[] = [];
  for (let i = 1; i <= 30; i++) {
    dates.push(addDays(new Date(), i));
  }
  return dates;
}

// Simulate some unavailable dates (e.g., public holidays)
export const UNAVAILABLE_DATES: string[] = [
  format(addDays(new Date(), 3), "yyyy-MM-dd"),
  format(addDays(new Date(), 7), "yyyy-MM-dd"),
  format(addDays(new Date(), 14), "yyyy-MM-dd"),
];

export function isDateAvailable(date: Date): boolean {
  const dateStr = format(date, "yyyy-MM-dd");
  return !UNAVAILABLE_DATES.includes(dateStr);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
