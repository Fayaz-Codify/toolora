import { RefreshCw } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { CopyButton } from '@/components/tools/copy-button';
import { RangeField } from '@/components/tools/range-field';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import {
    generatePassword,
    MAX_LENGTH,
    MIN_LENGTH,
    passwordStrength,
} from './generate-password';
import type {
    CharacterSet,
    PasswordOptions,
    Strength,
} from './generate-password';

const SETS: { set: CharacterSet; label: string }[] = [
    { set: 'uppercase', label: 'Capital letters' },
    { set: 'lowercase', label: 'Small letters' },
    { set: 'digits', label: 'Numbers' },
    { set: 'symbols', label: 'Symbols' },
];

const DEFAULTS: PasswordOptions = {
    length: 16,
    sets: ['uppercase', 'lowercase', 'digits', 'symbols'],
    skipLookalikes: false,
};

/** Also used on the homepage, so it renders on the server without a password. */
export function PasswordGenerator() {
    const [options, setOptions] = useState(DEFAULTS);
    const [password, setPassword] = useState('');

    useEffect(() => {
        setPassword(generatePassword(options));
    }, [options]);

    const change = (changes: Partial<PasswordOptions>) =>
        setOptions((current) => ({ ...current, ...changes }));

    const toggleSet = (set: CharacterSet, on: boolean) =>
        change({
            sets: on
                ? [...options.sets, set]
                : options.sets.filter((other) => other !== set),
        });

    return (
        <div className="grid gap-6">
            <div>
                <output
                    aria-label="Your password"
                    className="flex min-h-22 items-center rounded-lg bg-surface px-4 py-3 font-mono text-lg leading-7 break-all"
                >
                    {password}
                </output>
                <StrengthMeter strength={passwordStrength(options)} />
            </div>

            <div className="flex gap-2">
                <CopyButton
                    value={password}
                    label="Copy password"
                    className="h-10 flex-1"
                />
                <Button
                    type="button"
                    variant="outline"
                    className="h-10"
                    onClick={() => setPassword(generatePassword(options))}
                >
                    <RefreshCw />
                    New one
                </Button>
            </div>

            <RangeField
                label="Length"
                value={options.length}
                min={MIN_LENGTH}
                max={MAX_LENGTH}
                onChange={(length) => change({ length })}
            />

            <fieldset>
                <legend className="text-sm font-medium">Characters</legend>
                <div className="mt-2 grid grid-cols-2 gap-x-4">
                    {SETS.map(({ set, label }) => (
                        <Option
                            key={set}
                            label={label}
                            checked={options.sets.includes(set)}
                            // The last one can't be turned off.
                            disabled={
                                options.sets.length === 1 &&
                                options.sets[0] === set
                            }
                            onChange={(on) => toggleSet(set, on)}
                        />
                    ))}
                    <Option
                        label="Skip look-alikes"
                        checked={options.skipLookalikes}
                        onChange={(skipLookalikes) =>
                            change({ skipLookalikes })
                        }
                    />
                </div>
            </fieldset>
        </div>
    );
}

function Option({
    label,
    checked,
    disabled = false,
    onChange,
}: {
    label: string;
    checked: boolean;
    disabled?: boolean;
    onChange: (checked: boolean) => void;
}) {
    const id = useId();

    return (
        <div className="flex items-center gap-2">
            <Checkbox
                id={id}
                checked={checked}
                disabled={disabled}
                onCheckedChange={(next) => onChange(next === true)}
            />
            <label htmlFor={id} className="cursor-pointer py-2 text-sm">
                {label}
            </label>
        </div>
    );
}

function StrengthMeter({ strength }: { strength: Strength }) {
    return (
        <div className="mt-3 flex items-center gap-3 text-sm">
            <span aria-hidden="true" className="flex flex-1 gap-1">
                {[1, 2, 3, 4].map((step) => (
                    <span
                        key={step}
                        className={cn(
                            'h-1.5 flex-1 rounded-full',
                            step > strength.level
                                ? 'bg-border'
                                : strength.level === 1
                                  ? 'bg-destructive'
                                  : 'bg-highlight',
                        )}
                    />
                ))}
            </span>
            <span>{strength.label}</span>
        </div>
    );
}
