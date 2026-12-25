import { describe, expect, it } from 'vite-plus/test';
import { outputName, outputTypeFor } from './compress-image';
import { uniqueNames } from './download-all';
import { readImageInfo } from './image-type';

const bytes = (...parts: (string | number[])[]) =>
    Uint8Array.from(
        parts.flatMap((part) =>
            typeof part === 'string'
                ? part.split('').map((character) => character.charCodeAt(0))
                : part,
        ),
    );

const PNG = '\x89PNG\r\n\x1a\n';
const chunk = (type: string, size: number): (string | number[])[] => [
    [0, 0, 0, size],
    type,
    Array.from({ length: size + 4 }, () => 0),
];

describe('readImageInfo', () => {
    it('recognises each format by its content', () => {
        expect(readImageInfo(bytes([0xff, 0xd8, 0xff, 0xe0]))).toEqual({
            type: 'image/jpeg',
            animated: false,
        });
        expect(
            readImageInfo(
                bytes(PNG, ...chunk('IHDR', 13), ...chunk('IDAT', 1)),
            ),
        ).toEqual({ type: 'image/png', animated: false });
        expect(
            readImageInfo(bytes('RIFF', [0, 0, 0, 0], 'WEBPVP8 ', [0, 0, 0])),
        ).toEqual({ type: 'image/webp', animated: false });
    });

    it('notices animation', () => {
        expect(
            readImageInfo(bytes(PNG, ...chunk('IHDR', 13), ...chunk('acTL', 8)))
                ?.animated,
        ).toBe(true);
        expect(
            readImageInfo(
                bytes('RIFF', [0, 0, 0, 0], 'WEBPVP8X', [10, 0, 0, 0, 0b10]),
            )?.animated,
        ).toBe(true);
    });

    it('rejects anything else, whatever it is called', () => {
        expect(readImageInfo(bytes('hello'))).toBeNull();
        expect(readImageInfo(bytes('GIF89a'))).toBeNull();
        expect(readImageInfo(new Uint8Array())).toBeNull();
    });
});

it('keeps JPG as JPG and moves PNG to WebP in automatic mode', () => {
    expect(outputTypeFor('image/jpeg', 'auto')).toBe('image/jpeg');
    expect(outputTypeFor('image/png', 'auto')).toBe('image/webp');
    expect(outputTypeFor('image/png', 'jpg')).toBe('image/jpeg');
});

it('names the result after the original', () => {
    expect(outputName('my.photo.PNG', 'image/webp')).toBe(
        'my.photo-compressed.webp',
    );
    expect(outputName('photo', 'image/jpeg')).toBe('photo-compressed.jpg');
});

it('gives files in a ZIP different names', () => {
    expect(uniqueNames(['a.jpg', 'a.jpg', 'a-2.jpg', 'b.jpg'])).toEqual([
        'a.jpg',
        'a-2.jpg',
        'a-2-2.jpg',
        'b.jpg',
    ]);
});
