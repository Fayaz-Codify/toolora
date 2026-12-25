import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

type Choice<T extends string> = { value: T; label: string };

type ChoiceGroupProps<T extends string> = {
    label: string;
    choices: readonly Choice<T>[];
    value: T;
    onChange: (value: T) => void;
};

/** A short row of options where exactly one is always selected. */
export function ChoiceGroup<T extends string>({
    label,
    choices,
    value,
    onChange,
}: ChoiceGroupProps<T>) {
    return (
        <ToggleGroup
            type="single"
            variant="outline"
            aria-label={label}
            value={value}
            onValueChange={(next: string) => {
                // Pressing the selected option again would clear it.
                if (next !== '') {
                    onChange(next as T);
                }
            }}
        >
            {choices.map((choice) => (
                <ToggleGroupItem
                    key={choice.value}
                    value={choice.value}
                    className="px-4 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground"
                >
                    {choice.label}
                </ToggleGroupItem>
            ))}
        </ToggleGroup>
    );
}
