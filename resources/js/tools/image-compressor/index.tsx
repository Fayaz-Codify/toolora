import { Download } from 'lucide-react';
import { useState } from 'react';
import { ChoiceGroup } from '@/components/tools/choice-group';
import { FileDropzone } from '@/components/tools/file-dropzone';
import { RangeField } from '@/components/tools/range-field';
import { Button } from '@/components/ui/button';
import type { RejectedFile } from '@/lib/file-validation';
import { formatBytes, pluralize } from '@/lib/format';
import type { WorkspaceProps } from '@/tools/registry';
import type { CompressionSettings, OutputFormat } from './compress-image';
import { downloadAll } from './download-all';
import { ImageRow, percentSaved } from './image-row';
import { useImageQueue } from './use-image-queue';
import type { QueuedImage } from './use-image-queue';

const FORMATS = [
    { value: 'auto', label: 'Automatic' },
    { value: 'webp', label: 'WebP' },
    { value: 'jpg', label: 'JPG' },
] as const;

const FORMAT_HINTS: Record<OutputFormat, string> = {
    auto: 'JPG stays JPG. PNG becomes WebP, which keeps transparency.',
    webp: 'Usually the smallest, and it keeps transparency.',
    jpg: 'Opens everywhere. Transparent areas turn white.',
};

export default function ImageCompressor({ tool }: WorkspaceProps) {
    const [settings, setSettings] = useState<CompressionSettings>({
        quality: 75,
        format: 'auto',
    });
    const queue = useImageQueue(tool.input, settings);
    const { images, pending, running } = queue;

    if (images.length === 0) {
        return (
            <div className="grid gap-4">
                <FileDropzone input={tool.input} onFiles={queue.add} />
                <Rejections files={queue.rejected} />
            </div>
        );
    }

    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_18rem]">
            <div className="grid content-start gap-4">
                <ul className="divide-y rounded-xl border">
                    {images.map((image) => (
                        <ImageRow
                            key={image.id}
                            image={image}
                            disabled={running}
                            onRemove={() => queue.remove(image.id)}
                        />
                    ))}
                </ul>
                <Rejections files={queue.rejected} />
                {images.length < tool.input.maxFiles && (
                    <FileDropzone
                        compact
                        input={tool.input}
                        onFiles={queue.add}
                        disabled={running}
                    />
                )}
            </div>

            <div className="grid content-start gap-6">
                <RangeField
                    label="Quality"
                    value={settings.quality}
                    min={10}
                    max={95}
                    hint="Lower means smaller files with less detail."
                    onChange={(quality) =>
                        setSettings({ ...settings, quality })
                    }
                />
                <div>
                    <p className="mb-2 text-sm font-medium">Save as</p>
                    <ChoiceGroup
                        label="Save as"
                        choices={FORMATS}
                        value={settings.format}
                        onChange={(format) =>
                            setSettings({ ...settings, format })
                        }
                    />
                    <p className="mt-2 text-sm text-muted-foreground">
                        {FORMAT_HINTS[settings.format]}
                    </p>
                </div>
                {pending.length > 0 && (
                    <Button
                        type="button"
                        className="h-11"
                        disabled={running}
                        onClick={() => void queue.compressPending()}
                    >
                        Compress {pluralize(pending.length, 'image')}
                    </Button>
                )}
                {running ? (
                    <Progress
                        done={images.length - pending.length}
                        total={images.length}
                    />
                ) : (
                    <Summary images={images} />
                )}
                <Button
                    type="button"
                    variant="ghost"
                    disabled={running}
                    onClick={queue.clear}
                >
                    Start over
                </Button>
            </div>
        </div>
    );
}

function Progress({ done, total }: { done: number; total: number }) {
    return (
        <div role="status">
            <progress
                value={done}
                max={total}
                aria-label="Images compressed"
                className="h-2 w-full accent-primary"
            />
            <p className="mt-1 text-sm text-muted-foreground">
                {done} of {total} finished
            </p>
        </div>
    );
}

function Summary({ images }: { images: QueuedImage[] }) {
    const finished = images.flatMap(({ file, outcome }) =>
        outcome.status === 'done' ? [{ file, image: outcome.image }] : [],
    );

    if (finished.length < 2) {
        return null;
    }

    const before = finished.reduce((sum, { file }) => sum + file.size, 0);
    const after = finished.reduce((sum, { image }) => sum + image.blob.size, 0);

    return (
        <div className="grid gap-3">
            <p role="status">
                {pluralize(finished.length, 'image')} went from{' '}
                {formatBytes(before)} to {formatBytes(after)}, which is{' '}
                {percentSaved(before, after)}% smaller.
            </p>
            <Button
                type="button"
                variant="outline"
                className="h-11"
                onClick={() =>
                    void downloadAll(finished.map(({ image }) => image))
                }
            >
                <Download />
                Download all as ZIP
            </Button>
        </div>
    );
}

function Rejections({ files }: { files: RejectedFile[] }) {
    if (files.length === 0) {
        return null;
    }

    return (
        <div
            role="alert"
            className="rounded-xl border border-destructive/40 px-4 py-3 text-sm"
        >
            <p className="font-medium">
                {pluralize(files.length, 'file')} couldn't be added
            </p>
            <ul className="mt-1 text-muted-foreground">
                {files.map((file, position) => (
                    <li key={position} className="break-words">
                        <span className="text-foreground">{file.name}</span>:{' '}
                        {file.reason}
                    </li>
                ))}
            </ul>
        </div>
    );
}
