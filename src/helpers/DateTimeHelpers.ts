export async function getCurrentDateTimeByTimezone(giventimezone:string) {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
        timeZone: giventimezone,      // e.g., "America/Los_Angeles"
        month: 'short',               // "Oct"
        day: 'numeric',               // "4"
        hour: '2-digit',              // "08"
        minute: '2-digit',            // "46"
        hour12: true                  // "AM/PM"
    };
    const usTime = now.toLocaleString("en-US", options);
    const finalFormat = usTime
        .replace(' AM', 'am')
        .replace(' PM', 'pm');
    return finalFormat;
}