import { downloadBlob } from '@/lib/download';
import type { CompressedImage } from './compress-image';

/** Adds "-2", "-3" and so on, because names in a ZIP file must differ. */
export function uniqueNames(names: string[]): string[] {
    const used = new Set<string>();

    return names.map((name) => {
        const dot = name.lastIndexOf('.');
        let candidate = name;

        for (let copy = 2; used.has(candidate); copy += 1) {
            candidate = `${name.slice(0, dot)}-${copy}${name.slice(dot)}`;
        }

        used.add(candidate);

        return candidate;
    });
}

export async function downloadAll(images: CompressedImage[]): Promise<void> {
    const { zipSync } = await import('fflate');
    const names = uniqueNames(images.map((image) => image.fileName));
    const contents = await Promise.all(
        images.map(
            async ({ blob }) => new Uint8Array(await blob.arrayBuffer()),
        ),
    );

    // Images are compressed already, so the ZIP only bundles them.
    const archive = zipSync(
        Object.fromEntries(
            names.map((name, position) => [name, contents[position]]),
        ),
        { level: 0 },
    );

    downloadBlob(
        new Blob([archive], { type: 'application/zip' }),
        'compressed-images.zip',
    );
}
