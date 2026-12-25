import { useId } from 'react';

type RangeFieldProps = {
    label: string;
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
    hint?: string;
};

/** A labelled slider that always shows its value. */
export function RangeField({
    label,
    value,
    min,
    max,
    onChange,
    hint,
}: RangeFieldProps) {
    const id = useId();

    return (
        <div>
            <div className="flex items-baseline justify-between gap-4 text-sm">
                <label htmlFor={id} className="font-medium">
                    {label}
                </label>
                <output htmlFor={id} className="tabular-nums">
                    {value}
                </output>
            </div>
            <input
                id={id}
                type="range"
                min={min}
                max={max}
                value={value}
                aria-describedby={hint ? `${id}-hint` : undefined}
                onChange={(event) => onChange(event.target.valueAsNumber)}
                className="mt-2 h-6 w-full cursor-pointer"
            />
            {hint && (
                <p id={`${id}-hint`} className="text-sm text-muted-foreground">
                    {hint}
                </p>
            )}
        </div>
    );
}
