type Author = {firstName: string | null; lastName: string | null; username: string | null};

const timeFormat = new Intl.DateTimeFormat("ru-RU", {hour: "2-digit", minute: "2-digit"});
const dayFormat = new Intl.DateTimeFormat("ru-RU", {day: "2-digit", month: "2-digit", year: "numeric"});
const PHOTO_PATTERN = /^\[фото\] (https:\/\/\S+)$/;

// "Аня Иванова"; the name is missing only when the log has no messages of the user
export function fullName({firstName, lastName}: Author): string {
    return [firstName, lastName].filter(Boolean).join(" ") || "Без имени";
}

// Local time of the browser: today — "14:30", earlier — "21.12.2026, 14:30"
export function formatTime(iso: string): string {
    const date = new Date(iso);
    const isToday = date.toDateString() === new Date().toDateString();
    return isToday ? timeFormat.format(date) : `${dayFormat.format(date)}, ${timeFormat.format(date)}`;
}

// "[фото] https://…" → the address of the picture
export function photoUrl(text: string): string | undefined {
    return PHOTO_PATTERN.exec(text)?.[1];
}
