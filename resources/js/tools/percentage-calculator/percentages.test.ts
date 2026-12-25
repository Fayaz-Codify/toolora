import { describe, expect, it } from 'vite-plus/test';
import { changeBetween, parseField, percentOf, shareOf } from './percentages';

describe('percentages', () => {
    it('finds a percentage of a number', () => {
        expect(percentOf(15, 80)).toBe(12);
        expect(percentOf(110, 1.1)).toBe(1.21);
    });

    it('finds the share one number is of another', () => {
        expect(shareOf(12, 80)).toBe(15);
        expect(shareOf(1, 3)).toBe(33.3333);
        expect(shareOf(1, 0)).toBeNull();
    });

    it('finds the change between two numbers', () => {
        expect(changeBetween(40, 50)).toBe(25);
        expect(changeBetween(50, 40)).toBe(-20);
        expect(changeBetween(-10, -5)).toBe(50);
        expect(changeBetween(0, 5)).toBeNull();
    });

    it('hides the noise of binary fractions', () => {
        expect(percentOf(7, 0.1 + 0.2)).toBe(0.021);
        expect(shareOf(0.1 + 0.2, 0.3)).toBe(100);
    });

    it('has no answer when the numbers are too large', () => {
        expect(percentOf(1e200, 1e200)).toBeNull();
    });
});

it('tells an empty field apart from zero', () => {
    expect(parseField('')).toBeNull();
    expect(parseField('-')).toBeNull();
    expect(parseField('0')).toBe(0);
    expect(parseField(' 1.5 ')).toBe(1.5);
});
