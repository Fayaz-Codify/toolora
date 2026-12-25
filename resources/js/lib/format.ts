const UNITS = ['B', 'KB', 'MB', 'GB'] as const;

export function formatBytes(bytes: number): string {
    let value = bytes;
    let unit = 0;

    while (value >= 1000 && unit < UNITS.length - 1) {
        value /= 1000;
        unit += 1;
    }

    const digits = unit === 0 || value >= 100 ? 0 : 1;

    return `${value.toFixed(digits)} ${UNITS[unit]}`;
}

/** "23 Dec 2026". The locale and time zone are fixed so server and browser agree. */
export function formatDate(isoDate: string): string {
    return new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(isoDate));
}

export function pluralize(
    count: number,
    singular: string,
    plural = `${singular}s`,
): string {
    return `${count.toLocaleString('en')} ${count === 1 ? singular : plural}`;
}
