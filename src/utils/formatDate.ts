import { format, formatDistance, formatRelative, isValid } from "date-fns";

/**
 * Check if a date is valid
 */
function isValidDate(date: Date | string | undefined | null): boolean {
  if (!date) return false;
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return isValid(dateObj);
}

/**
 * Format a date to a readable string
 */
export function formatDate(
  date: Date | string | undefined | null,
  formatStr: string = "MMM dd, yyyy"
): string {
  if (!isValidDate(date)) {
    return "Invalid date";
  }
  const dateObj = typeof date === "string" ? new Date(date) : date!;
  return format(dateObj, formatStr);
}

/**
 * Format a date relative to now (e.g., "2 hours ago")
 */
export function formatRelativeDate(
  date: Date | string | undefined | null
): string {
  if (!isValidDate(date)) {
    return "Invalid date";
  }
  const dateObj = typeof date === "string" ? new Date(date) : date!;
  return formatDistance(dateObj, new Date(), { addSuffix: true });
}

/**
 * Format a date relative to now with more context (e.g., "yesterday at 3:30 PM")
 */
export function formatRelativeWithTime(
  date: Date | string | undefined | null
): string {
  if (!isValidDate(date)) {
    return "Invalid date";
  }
  const dateObj = typeof date === "string" ? new Date(date) : date!;
  return formatRelative(dateObj, new Date());
}

/**
 * Format date for datetime-local input
 */
export function formatDateTimeLocal(
  date: Date | string | undefined | null
): string {
  if (!isValidDate(date)) {
    return "";
  }
  const dateObj = typeof date === "string" ? new Date(date) : date!;
  return format(dateObj, "yyyy-MM-dd'T'HH:mm");
}
