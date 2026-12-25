export type ImageType = 'image/jpeg' | 'image/png' | 'image/webp';

export type ImageInfo = { type: ImageType; animated: boolean };

const ascii = (bytes: Uint8Array, start: number, length: number) =>
    String.fromCharCode(...bytes.subarray(start, start + length));

/**
 * Works out the real format from the first bytes of a file. Names and MIME
 * types can't be trusted: both come from the file extension.
 */
export function readImageInfo(bytes: Uint8Array): ImageInfo | null {
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
        return { type: 'image/jpeg', animated: false };
    }

    if (ascii(bytes, 0, 8) === '\x89PNG\r\n\x1a\n') {
        return { type: 'image/png', animated: hasAnimationChunk(bytes) };
    }

    if (ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 4) === 'WEBP') {
        const extended = ascii(bytes, 12, 4) === 'VP8X';

        return {
            type: 'image/webp',
            animated: extended && (bytes[20] & 0b10) !== 0,
        };
    }

    return null;
}

/** Animated PNGs announce themselves with an "acTL" chunk before the pixels. */
function hasAnimationChunk(bytes: Uint8Array): boolean {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let offset = 8;

    while (offset + 8 <= bytes.length) {
        const chunk = ascii(bytes, offset + 4, 4);

        if (chunk === 'acTL') {
            return true;
        }

        if (chunk === 'IDAT') {
            return false;
        }

        offset += 12 + view.getUint32(offset);
    }

    return false;
}
