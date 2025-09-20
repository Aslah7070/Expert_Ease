export function formatDateToIST(utcDateString: string): string {
  const date = new Date(utcDateString);

  return date.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}