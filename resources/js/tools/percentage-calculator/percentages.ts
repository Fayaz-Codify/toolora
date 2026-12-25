/** `null` means the question has no answer, such as a change from zero. */
export type Answer = number | null;

export function percentOf(percent: number, total: number): Answer {
    return tidy((percent * total) / 100);
}

export function shareOf(part: number, total: number): Answer {
    return total === 0 ? null : tidy((part / total) * 100);
}

export function changeBetween(from: number, to: number): Answer {
    // Dividing by the size of the old value keeps the sign right when it is
    // negative: going from -10 to -5 is an increase.
    return from === 0 ? null : tidy(((to - from) / Math.abs(from)) * 100);
}

/** Rounds away the noise binary fractions leave behind, as in 0.1 + 0.2. */
function tidy(value: number): Answer {
    return Number.isFinite(value)
        ? Number(Number(value.toPrecision(12)).toFixed(4))
        : null;
}

/** Reads a field, treating an empty or unfinished entry as "no value yet". */
export function parseField(value: string): number | null {
    const trimmed = value.trim();
    const number = Number(trimmed);

    return trimmed === '' || !Number.isFinite(number) ? null : number;
}
