export const MIN_LENGTH = 8;
export const MAX_LENGTH = 64;

export const CHARACTER_SETS = {
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    digits: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{};:,.?',
} as const;

export type CharacterSet = keyof typeof CHARACTER_SETS;

export type PasswordOptions = {
    length: number;
    sets: CharacterSet[];
    skipLookalikes: boolean;
};

const LOOKALIKES = /[Il1O0o]/g;

function charactersOf(set: CharacterSet, skipLookalikes: boolean): string {
    return skipLookalikes
        ? CHARACTER_SETS[set].replace(LOOKALIKES, '')
        : CHARACTER_SETS[set];
}

/** A random whole number below the limit, with every value equally likely. */
function randomBelow(limit: number): number {
    const ceiling = Math.floor(0x1_0000_0000 / limit) * limit;
    const buffer = new Uint32Array(1);

    // Values past the last full multiple would favour small numbers.
    do {
        crypto.getRandomValues(buffer);
    } while (buffer[0] >= ceiling);

    return buffer[0] % limit;
}

/** Contains at least one character from every chosen set. */
export function generatePassword(options: PasswordOptions): string {
    if (options.sets.length === 0) {
        throw new Error('Choose at least one kind of character.');
    }

    const pools = options.sets.map((set) =>
        charactersOf(set, options.skipLookalikes),
    );
    const everything = pools.join('');
    const pick = (pool: string) => pool[randomBelow(pool.length)];

    const characters = [
        ...pools.map(pick),
        ...Array.from({ length: options.length - pools.length }, () =>
            pick(everything),
        ),
    ];

    for (let index = characters.length - 1; index > 0; index -= 1) {
        const other = randomBelow(index + 1);

        [characters[index], characters[other]] = [
            characters[other],
            characters[index],
        ];
    }

    return characters.join('');
}

export type Strength = {
    label: 'Weak' | 'Fair' | 'Strong' | 'Very strong';
    level: 1 | 2 | 3 | 4;
};

/** Based on how many guesses it would take to try every possibility. */
export function passwordStrength(options: PasswordOptions): Strength {
    const poolSize = options.sets
        .map((set) => charactersOf(set, options.skipLookalikes).length)
        .reduce((total, size) => total + size, 0);
    const bits = poolSize === 0 ? 0 : options.length * Math.log2(poolSize);

    if (bits < 50) {
        return { label: 'Weak', level: 1 };
    }

    if (bits < 70) {
        return { label: 'Fair', level: 2 };
    }

    return bits < 100
        ? { label: 'Strong', level: 3 }
        : { label: 'Very strong', level: 4 };
}
