import { describe, expect, it } from 'vite-plus/test';
import type { ToolInput } from '@/types';
import { describeFormats, selectFiles } from './file-validation';

const input: ToolInput = {
    kind: 'files',
    mimeTypes: ['image/jpeg', 'image/png'],
    extensions: ['jpg', 'jpeg', 'png'],
    maxFiles: 2,
    maxFileSizeMb: 1,
    maxCharacters: 0,
};
const file = (name: string, type: string, size = 10) =>
    new File([new Uint8Array(size)], name, { type });

describe('selectFiles', () => {
    it('accepts supported files, by extension if the type is unknown', () => {
        const files = [file('a.jpg', 'image/jpeg'), file('b.PNG', '')];

        expect(selectFiles(files, input)).toEqual({
            accepted: files,
            rejected: [],
        });
    });

    it.each([
        [file('a.gif', 'image/gif'), /isn't supported/],
        [file('a.png', 'image/png', 0), /empty/],
        [file('a.png', 'image/png', 1024 * 1024 + 1), /larger than 1 MB/],
    ])('explains why a file is refused', (candidate, reason) => {
        const { accepted, rejected } = selectFiles([candidate], input);

        expect(accepted).toEqual([]);
        expect(rejected[0].reason).toMatch(reason);
    });

    it('counts files that were added earlier', () => {
        const { accepted, rejected } = selectFiles(
            [file('b.png', 'image/png'), file('c.png', 'image/png')],
            input,
            1,
        );

        expect(accepted).toHaveLength(1);
        expect(rejected[0]).toMatchObject({
            name: 'c.png',
            reason: expect.stringMatching(/up to 2 files/),
        });
    });
});

it('lists formats in plain words', () => {
    expect(describeFormats(input)).toBe('JPG or PNG');
    expect(
        describeFormats({ ...input, extensions: ['jpg', 'png', 'webp'] }),
    ).toBe('JPG, PNG or WebP');
});
