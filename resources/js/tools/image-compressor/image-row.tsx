import { ArrowRight, Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { downloadBlob } from '@/lib/download';
import { formatBytes } from '@/lib/format';
import type { QueuedImage } from './use-image-queue';

export function percentSaved(before: number, after: number): number {
    return Math.floor((1 - after / before) * 100);
}

export function ImageRow({
    image,
    disabled,
    onRemove,
}: {
    image: QueuedImage;
    disabled: boolean;
    onRemove: () => void;
}) {
    const { file, outcome } = image;

    return (
        <li className="flex items-center gap-4 p-3">
            <Preview image={image} />
            <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{file.name}</p>
                <Outcome image={image} />
            </div>
            {outcome.status === 'done' && (
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={`Download ${outcome.image.fileName}`}
                    onClick={() =>
                        downloadBlob(outcome.image.blob, outcome.image.fileName)
                    }
                >
                    <Download />
                </Button>
            )}
            <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Remove ${file.name}`}
                disabled={disabled}
                onClick={onRemove}
            >
                <X />
            </Button>
        </li>
    );
}

function Outcome({ image }: { image: QueuedImage }) {
    const { file, outcome } = image;
    const size = formatBytes(file.size);

    switch (outcome.status) {
        case 'waiting':
            return <p className="text-sm text-muted-foreground">{size}</p>;
        case 'working':
            return (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Spinner className="size-3.5" />
                    Compressing
                </p>
            );
        case 'done':
            return (
                <p className="flex flex-wrap items-center gap-x-2 text-sm tabular-nums">
                    <span className="text-muted-foreground">
                        <span className="sr-only">Before: </span>
                        {size}
                    </span>
                    <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 text-muted-foreground"
                    />
                    <span>
                        <span className="sr-only">After: </span>
                        {formatBytes(outcome.image.blob.size)}
                    </span>
                    <span className="rounded-full bg-highlight-soft px-2 text-highlight-soft-foreground">
                        {percentSaved(file.size, outcome.image.blob.size)}%
                        smaller
                    </span>
                </p>
            );
        case 'not-smaller':
            return (
                <p className="text-sm text-muted-foreground">
                    Your original ({size}) is already smaller. Try a lower
                    quality.
                </p>
            );
        case 'failed':
            return <p className="text-sm text-destructive">{outcome.reason}</p>;
    }
}

function Preview({ image }: { image: QueuedImage }) {
    const { file, originalUrl, outcome } = image;
    const thumbnail = (
        <img
            src={originalUrl}
            alt=""
            className="size-14 rounded-lg bg-surface object-cover"
        />
    );

    if (outcome.status !== 'done') {
        return thumbnail;
    }

    return (
        <Dialog>
            <DialogTrigger
                aria-label={`Preview compressed ${file.name}`}
                className="shrink-0 cursor-zoom-in rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {thumbnail}
            </DialogTrigger>
            <DialogContent className="sm:max-w-4xl">
                <DialogTitle className="truncate pr-8">
                    {outcome.image.fileName}
                </DialogTitle>
                <DialogDescription>
                    Compressed to {formatBytes(outcome.image.blob.size)}
                </DialogDescription>
                <img
                    src={outcome.url}
                    alt={`Compressed version of ${file.name}`}
                    className="max-h-[70vh] w-full rounded-lg bg-surface object-contain"
                />
            </DialogContent>
        </Dialog>
    );
}
