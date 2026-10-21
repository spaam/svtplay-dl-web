// Release dates are written in Swedish local time. Formatting in UTC would
// move releases made shortly after midnight to the previous day.
export function formatDate(date: Date): string {
    return date.toLocaleDateString("sv-SE", { timeZone: "Europe/Stockholm" });
}
