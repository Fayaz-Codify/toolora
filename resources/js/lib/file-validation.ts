import type { ToolInput } from '@/types';

export type RejectedFile = { name: string; reason: string };

export type FileSelection = {
    accepted: File[];
    rejected: RejectedFile[];
};

function extensionOf(name: string): string {
    return name.includes('.') ? name.split('.').pop()!.toLowerCase() : '';
}

function reasonToReject(file: File, input: ToolInput): string | null {
    // Some systems report no type at all, so the extension is a fallback.
    const supported = file.type
        ? input.mimeTypes.includes(file.type)
        : input.extensions.includes(extensionOf(file.name));

    if (!supported) {
        return `This file type isn't supported. Use ${describeFormats(input)}.`;
    }

    if (file.size === 0) {
        return 'This file is empty.';
    }

    if (file.size > input.maxFileSizeMb * 1024 * 1024) {
        return `This file is larger than ${input.maxFileSizeMb} MB.`;
    }

    return null;
}

/** Sorts newly added files into usable ones and ones the tool can't take. */
export function selectFiles(
    files: File[],
    input: ToolInput,
    alreadyAdded = 0,
): FileSelection {
    const accepted: File[] = [];
    const rejected: RejectedFile[] = [];

    for (const file of files) {
        const reason =
            reasonToReject(file, input) ??
            (alreadyAdded + accepted.length >= input.maxFiles
                ? `You can add up to ${input.maxFiles} files at a time.`
                : null);

        if (reason) {
            rejected.push({ name: file.name, reason });
        } else {
            accepted.push(file);
        }
    }

    return { accepted, rejected };
}

/** "JPG, PNG or WebP" */
export function describeFormats(input: ToolInput): string {
    const names = input.extensions
        .filter((extension) => extension !== 'jpeg')
        .map((extension) =>
            extension === 'webp' ? 'WebP' : extension.toUpperCase(),
        );

    return names.length < 2
        ? names.join('')
        : `${names.slice(0, -1).join(', ')} or ${names.at(-1)}`;
}
