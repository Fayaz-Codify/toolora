import { describe, expect, it } from 'vite-plus/test';
import { countText, formatReadingTime } from './count-text';

describe('countText', () => {
    it('counts nothing in empty or blank text', () => {
        expect(countText('')).toEqual({
            words: 0,
            characters: 0,
            charactersWithoutSpaces: 0,
            sentences: 0,
            paragraphs: 0,
            readingSeconds: 0,
        });
        expect(countText(' \n\n ')).toMatchObject({ words: 0, paragraphs: 0 });
    });

    it('counts words the way word processors do', () => {
        expect(countText("It's a well-known fact - really.").words).toBe(5);
    });

    it('splits paragraphs on blank lines only', () => {
        expect(countText('One.\nStill one.\n\n\nTwo.').paragraphs).toBe(2);
    });

    it('counts sentences', () => {
        expect(countText('Hello there. How are you? Fine!').sentences).toBe(3);
    });

    it('counts an emoji or accented letter as one character', () => {
        expect(countText('👨‍👩‍👧').characters).toBe(1);
        expect(countText('e\u0301').characters).toBe(1);
    });

    it('counts words in languages written without spaces', () => {
        const { words } = countText('我喜欢学习语言');

        expect(words).toBeGreaterThan(1);
        expect(words).toBeLessThan(7);
    });

    it('counts words in right-to-left text', () => {
        expect(countText('یہ ایک جملہ ہے۔').words).toBe(4);
    });

    it('estimates reading time at 230 words per minute', () => {
        expect(countText('word '.repeat(460)).readingSeconds).toBe(120);
    });
});

it('writes reading time as seconds, then minutes', () => {
    expect(formatReadingTime(0)).toBe('0 sec');
    expect(formatReadingTime(59)).toBe('59 sec');
    expect(formatReadingTime(120)).toBe('2 min');
});
