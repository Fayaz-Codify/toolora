import { describe, expect, it } from 'vite-plus/test';
import { formatJson } from './format-json';

const format = (source: string, indent: string | null = '  ') => {
    const result = formatJson(source, indent);

    return result.ok ? result.output : result.problem;
};

describe('formatJson', () => {
    it.each([
        '{"a":1,"b":[true,false,null],"c":{"d":"x"}}',
        '[]',
        '{}',
        '[[],{},[{}]]',
        '"just text"',
        '-1.5e+10',
        '{"escapes":"\\" \\\\ \\/ \\b \\f \\n \\r \\t \\u00e9"}',
        '  [1 , 2 ]\n',
        '{"emoji":"👩‍🚀","urdu":"سلام"}',
    ])('agrees with JSON.parse about %s', (source) => {
        expect(format(source)).toBe(
            JSON.stringify(JSON.parse(source), null, 2)
                // JSON.stringify writes some escapes and numbers differently.
                .replace('" \\\\ / ', '" \\\\ \\/ ')
                .replace('é', '\\u00e9')
                .replace('-15000000000', '-1.5e+10'),
        );
        expect(JSON.parse(format(source, null) as string)).toEqual(
            JSON.parse(source),
        );
    });

    it('keeps long numbers, number style, key order and repeated keys', () => {
        const source = '{"z":12345678901234567890,"a":1.0,"a":2}';

        expect(format(source, null)).toBe(source);
    });

    it.each([
        ['{"a":1,}', 1, 8, /extra comma/],
        ['[1,2,]', 1, 6, /extra comma/],
        ['{\n  "a": 1\n  "b": 2\n}', 3, 3, /comma/],
        ['{"a" 1}', 1, 6, /colon/],
        ["{'a':1}", 1, 2, /double quotes/],
        ['{a:1}', 1, 2, /key in double quotes/],
        ['[1', 1, 3, /closing \]/],
        ['{"a":"x', 1, 6, /closing quote/],
        ['[01]', 1, 2, /number/],
        ['[1] x', 1, 5, /extra text/],
        ['// note\n1', 1, 1, /Comments/],
        ['["\\x"]', 1, 3, /backslash/],
        ['[NaN]', 1, 2, /value/],
        ['[1}', 1, 3, /closing \]/],
        [']', 1, 1, /value/],
    ])('explains what is wrong with %s', (source, line, column, message) => {
        expect(() => JSON.parse(source)).toThrow();
        expect(format(source)).toMatchObject({
            line,
            column,
            message: expect.stringMatching(message),
        });
    });

    it('handles very deep nesting', () => {
        const depth = 20_000;

        expect(format('['.repeat(depth) + ']'.repeat(depth), null)).toBe(
            '['.repeat(depth) + ']'.repeat(depth),
        );
    });
});
