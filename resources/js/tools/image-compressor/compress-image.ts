import { readImageInfo } from './image-type';
import type { ImageType } from './image-type';

export type OutputFormat = 'auto' | 'jpg' | 'webp';

export type CompressionSettings = {
    /** 1 to 100 */
    quality: number;
    format: OutputFormat;
};

export type CompressedImage = {
    blob: Blob;
    fileName: string;
};

/** A failure with a message that can be shown to the visitor as it is. */
export class ImageProblem extends Error {}

const HEADER_BYTES = 64 * 1024;

const EXTENSIONS: Record<ImageType, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
};

/**
 * Browsers can't make a PNG smaller by lowering its quality, so automatic
 * mode moves PNG files to WebP, which keeps their transparency.
 */
export function outputTypeFor(
    source: ImageType,
    format: OutputFormat,
): ImageType {
    if (format === 'auto') {
        return source === 'image/jpeg' ? 'image/jpeg' : 'image/webp';
    }

    return format === 'jpg' ? 'image/jpeg' : 'image/webp';
}

export function outputName(originalName: string, type: ImageType): string {
    const base = originalName.replace(/\.[^.]+$/, '') || 'image';

    return `${base}-compressed.${EXTENSIONS[type]}`;
}

export async function compressImage(
    file: File,
    settings: CompressionSettings,
): Promise<CompressedImage> {
    const header = await file.slice(0, HEADER_BYTES).arrayBuffer();
    const info = readImageInfo(new Uint8Array(header));

    if (!info) {
        throw new ImageProblem("This isn't a JPG, PNG or WebP image.");
    }

    if (info.animated) {
        throw new ImageProblem(
            "Animated images aren't supported, because only the first frame would be kept.",
        );
    }

    const type = outputTypeFor(info.type, settings.format);
    const blob = await encode(file, type, settings.quality / 100);

    return { blob, fileName: outputName(file.name, type) };
}

async function encode(
    file: File,
    type: ImageType,
    quality: number,
): Promise<Blob> {
    let bitmap: ImageBitmap;

    try {
        bitmap = await createImageBitmap(file);
    } catch {
        throw new ImageProblem(
            'This image is damaged and could not be opened.',
        );
    }

    try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        canvas.width = bitmap.width;
        canvas.height = bitmap.height;

        if (!context) {
            throw new ImageProblem(
                "Your browser couldn't open a canvas to work on.",
            );
        }

        if (type === 'image/jpeg') {
            // JPG has no transparency. Without this, clear areas turn black.
            context.fillStyle = '#fff';
            context.fillRect(0, 0, canvas.width, canvas.height);
        }

        context.drawImage(bitmap, 0, 0);

        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, type, quality),
        );

        if (!blob) {
            throw new ImageProblem(
                'This image has too many pixels for your browser to handle.',
            );
        }

        // Safari quietly returns a PNG when it can't write the format.
        if (blob.type !== type) {
            throw new ImageProblem(
                "Your browser can't create WebP files. Choose JPG instead.",
            );
        }

        return blob;
    } finally {
        bitmap.close();
    }
}
