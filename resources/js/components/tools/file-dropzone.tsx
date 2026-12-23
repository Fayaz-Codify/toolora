import { Upload } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { describeFormats } from '@/lib/file-validation';
import { cn } from '@/lib/utils';
import type { ToolInput } from '@/types';

type FileDropzoneProps = {
    input: ToolInput;
    onFiles: (files: File[]) => void;
    /** A shorter version, for when files have already been added. */
    compact?: boolean;
    disabled?: boolean;
};

/** Accepts files by drop or by the system file picker. */
export function FileDropzone({
    input,
    onFiles,
    compact = false,
    disabled = false,
}: FileDropzoneProps) {
    const id = useId();
    const [dragging, setDragging] = useState(false);
    // Moving over a child fires "leave" on the parent, so entries are counted.
    const depth = useRef(0);
    const multiple = input.maxFiles > 1;

    return (
        <label
            htmlFor={id}
            onDragEnter={(event) => {
                event.preventDefault();
                depth.current += 1;
                setDragging(true);
            }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={() => {
                depth.current -= 1;

                if (depth.current === 0) {
                    setDragging(false);
                }
            }}
            onDrop={(event) => {
                event.preventDefault();
                depth.current = 0;
                setDragging(false);

                if (!disabled) {
                    onFiles(Array.from(event.dataTransfer.files));
                }
            }}
            className={cn(
                'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-input bg-surface px-6 text-center transition-colors',
                'focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 hover:border-secondary',
                compact ? 'py-5' : 'min-h-64 py-10',
                dragging && 'border-secondary bg-highlight-soft',
                disabled && 'pointer-events-none opacity-60',
            )}
        >
            <input
                id={id}
                type="file"
                multiple={multiple}
                disabled={disabled}
                accept={[
                    ...input.mimeTypes,
                    ...input.extensions.map((extension) => `.${extension}`),
                ].join(',')}
                aria-describedby={`${id}-limits`}
                onChange={(event) => {
                    onFiles(Array.from(event.target.files ?? []));
                    // Lets the same file be chosen again after it is removed.
                    event.target.value = '';
                }}
                className="sr-only"
            />
            {!compact && (
                <Upload
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="mb-4 size-8 text-secondary"
                />
            )}
            <span className="font-medium">
                {compact
                    ? 'Add more files'
                    : `Drop ${multiple ? 'files' : 'a file'} here, or choose from your device`}
            </span>
            <span
                id={`${id}-limits`}
                className="mt-1 text-sm text-surface-foreground"
            >
                {describeFormats(input)}, up to {input.maxFileSizeMb} MB
                {multiple && ` each, ${input.maxFiles} files at most`}
            </span>
        </label>
    );
}
