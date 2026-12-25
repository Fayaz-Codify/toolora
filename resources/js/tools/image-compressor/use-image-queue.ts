import { useEffect, useRef, useState } from 'react';
import { selectFiles } from '@/lib/file-validation';
import type { RejectedFile } from '@/lib/file-validation';
import type { ToolInput } from '@/types';
import { compressImage, ImageProblem } from './compress-image';
import type { CompressedImage, CompressionSettings } from './compress-image';

export type QueuedImage = {
    id: string;
    file: File;
    /** Object URL of the original, for its thumbnail. */
    originalUrl: string;
    /** The settings the current outcome was made with. */
    settingsKey: string | null;
    outcome:
        | { status: 'waiting' }
        | { status: 'working' }
        | { status: 'done'; image: CompressedImage; url: string }
        | { status: 'not-smaller' }
        | { status: 'failed'; reason: string };
};

export type UseImageQueueReturn = {
    images: QueuedImage[];
    rejected: RejectedFile[];
    /** Images that have no outcome for the current settings yet. */
    pending: QueuedImage[];
    running: boolean;
    add: (files: File[]) => void;
    remove: (id: string) => void;
    clear: () => void;
    compressPending: () => Promise<void>;
};

/** For React keys. crypto.randomUUID() would only work over HTTPS. */
let lastId = 0;

function nextId(): string {
    lastId += 1;

    return String(lastId);
}

function keyOf(settings: CompressionSettings): string {
    return `${settings.format}:${settings.quality}`;
}

function releaseUrls(image: QueuedImage): void {
    URL.revokeObjectURL(image.originalUrl);

    if (image.outcome.status === 'done') {
        URL.revokeObjectURL(image.outcome.url);
    }
}

/** Holds the added images and compresses them one after another. */
export function useImageQueue(
    input: ToolInput,
    settings: CompressionSettings,
): UseImageQueueReturn {
    const [images, setImages] = useState<QueuedImage[]>([]);
    const [rejected, setRejected] = useState<RejectedFile[]>([]);
    const [running, setRunning] = useState(false);
    const latest = useRef(images);
    const settingsKey = keyOf(settings);
    const pending = images.filter((image) => image.settingsKey !== settingsKey);

    useEffect(() => {
        latest.current = images;
    }, [images]);

    useEffect(() => () => latest.current.forEach(releaseUrls), []);

    const update = (id: string, changes: Partial<QueuedImage>) =>
        setImages((current) =>
            current.map((image) =>
                image.id === id ? { ...image, ...changes } : image,
            ),
        );

    const add = (files: File[]) => {
        const selection = selectFiles(files, input, images.length);

        setRejected(selection.rejected);

        const added = selection.accepted.map((file) => ({
            id: nextId(),
            file,
            originalUrl: URL.createObjectURL(file),
            settingsKey: null,
            outcome: { status: 'waiting' as const },
        }));

        setImages((current) => [...current, ...added]);
    };

    const remove = (id: string) => {
        const image = images.find((candidate) => candidate.id === id);

        if (image) {
            releaseUrls(image);
            setImages((current) => current.filter((other) => other.id !== id));
        }
    };

    const clear = () => {
        images.forEach(releaseUrls);
        setImages([]);
        setRejected([]);
    };

    const compressPending = async () => {
        setRunning(true);

        // One at a time: decoding several large photos at once can use up the
        // memory of a phone.
        for (const image of pending) {
            if (image.outcome.status === 'done') {
                URL.revokeObjectURL(image.outcome.url);
            }

            update(image.id, { outcome: { status: 'working' } });
            update(image.id, {
                settingsKey,
                outcome: await outcomeFor(image.file, settings),
            });
        }

        setRunning(false);
    };

    return {
        images,
        rejected,
        pending,
        running,
        add,
        remove,
        clear,
        compressPending,
    };
}

async function outcomeFor(
    file: File,
    settings: CompressionSettings,
): Promise<QueuedImage['outcome']> {
    try {
        const image = await compressImage(file, settings);

        return image.blob.size < file.size
            ? { status: 'done', image, url: URL.createObjectURL(image.blob) }
            : { status: 'not-smaller' };
    } catch (error) {
        return {
            status: 'failed',
            reason:
                error instanceof ImageProblem
                    ? error.message
                    : 'Something went wrong with this image.',
        };
    }
}
