import { describe, expect, it } from 'vite-plus/test';
import {
    CHARACTER_SETS,
    generatePassword,
    passwordStrength,
} from './generate-password';
import type { CharacterSet, PasswordOptions } from './generate-password';

const ALL = Object.keys(CHARACTER_SETS) as CharacterSet[];
const options = (changes: Partial<PasswordOptions> = {}): PasswordOptions => ({
    length: 16,
    sets: ALL,
    skipLookalikes: false,
    ...changes,
});
const many = (settings: PasswordOptions) =>
    Array.from({ length: 300 }, () => generatePassword(settings));

describe('generatePassword', () => {
    it.each([8, 16, 64])('makes passwords of %i characters', (length) => {
        expect(generatePassword(options({ length }))).toHaveLength(length);
    });

    it('always includes every chosen kind of character', () => {
        for (const password of many(options({ length: 8 }))) {
            for (const set of ALL) {
                expect(
                    password
                        .split('')
                        .some((character) =>
                            CHARACTER_SETS[set].includes(character),
                        ),
                ).toBe(true);
            }
        }
    });

    it('uses nothing but the chosen characters', () => {
        for (const password of many(options({ sets: ['digits'] }))) {
            expect(password).toMatch(/^\d{16}$/);
        }
    });

    it('can leave out characters that look alike', () => {
        const passwords = many(options({ skipLookalikes: true }));

        expect(passwords.join('')).not.toMatch(/[Il1O0o]/);
    });

    it('does not repeat itself', () => {
        expect(new Set(many(options())).size).toBe(300);
    });

    it('picks every character about equally often', () => {
        const text = Array.from({ length: 500 }, () =>
            generatePassword(options({ length: 64, sets: ['digits'] })),
        ).join('');

        for (const digit of CHARACTER_SETS.digits) {
            const share = text.split(digit).length / text.length;

            expect(share).toBeGreaterThan(0.09);
            expect(share).toBeLessThan(0.11);
        }
    });

    it('refuses to work without any characters', () => {
        expect(() => generatePassword(options({ sets: [] }))).toThrow();
    });
});

it('rates longer and more varied passwords as stronger', () => {
    const level = (changes: Partial<PasswordOptions>) =>
        passwordStrength(options(changes)).label;

    expect(level({ length: 8, sets: ['digits'] })).toBe('Weak');
    expect(level({ length: 8 })).toBe('Fair');
    expect(level({ length: 12 })).toBe('Strong');
    expect(level({ length: 16 })).toBe('Very strong');
});
