import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { CopyButton } from '@/components/tools/copy-button';
import { Input } from '@/components/ui/input';
import { changeBetween, parseField, percentOf, shareOf } from './percentages';
import type { Answer } from './percentages';

type Result = { text: string; value: string } | { problem: string } | null;

export default function PercentageCalculator() {
    return (
        <div className="divide-y">
            <Question
                title="A percentage of a number"
                calculate={percentOf}
                describe={(answer) => format(answer)}
                noAnswer="These numbers are too large to work with."
            >
                {(first, second) => (
                    <>
                        What is {first('Percentage', '15')}% of{' '}
                        {second('Number', '80')}?
                    </>
                )}
            </Question>
            <Question
                title="One number as a share of another"
                calculate={shareOf}
                describe={(answer) => `${format(answer)}%`}
                noAnswer="The second number can't be zero."
            >
                {(first, second) => (
                    <>
                        {first('Part', '12')} is what percent of{' '}
                        {second('Total', '80')}?
                    </>
                )}
            </Question>
            <Question
                title="The change between two numbers"
                calculate={changeBetween}
                describe={describeChange}
                noAnswer="A change from zero can't be written as a percentage."
            >
                {(first, second) => (
                    <>
                        What is the change from {first('From', '40')} to{' '}
                        {second('To', '50')}?
                    </>
                )}
            </Question>
        </div>
    );
}

type Field = (label: string, placeholder: string) => ReactNode;

type QuestionProps = {
    title: string;
    calculate: (first: number, second: number) => Answer;
    describe: (answer: number) => string;
    noAnswer: string;
    children: (first: Field, second: Field) => ReactNode;
};

function Question({
    title,
    calculate,
    describe,
    noAnswer,
    children,
}: QuestionProps) {
    const id = useId();
    const [values, setValues] = useState<[string, string]>(['', '']);
    const [first, second] = values.map(parseField);

    let result: Result = null;

    if (first !== null && second !== null) {
        const answer = calculate(first, second);

        result =
            answer === null
                ? { problem: noAnswer }
                : { text: describe(answer), value: String(answer) };
    }

    const field =
        (position: 0 | 1): Field =>
        (label, placeholder) => (
            <Input
                type="number"
                step="any"
                inputMode="decimal"
                aria-label={label}
                placeholder={placeholder}
                value={values[position]}
                onChange={(event) => {
                    const next: [string, string] = [...values];

                    next[position] = event.target.value;
                    setValues(next);
                }}
                className="mx-1 inline-flex h-11 w-28 text-center tabular-nums"
            />
        );

    return (
        <section
            aria-labelledby={id}
            className="grid items-center gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[1fr_16rem]"
        >
            <div>
                <h2 id={id} className="text-sm text-muted-foreground">
                    {title}
                </h2>
                <p className="mt-2 text-lg leading-[3.25rem]">
                    {children(field(0), field(1))}
                </p>
            </div>
            <div className="flex min-h-20 items-center justify-between gap-3 rounded-xl bg-surface px-5 py-3">
                <output className="min-w-0">
                    {result === null ? (
                        <span className="text-sm text-surface-foreground">
                            Fill in both numbers
                        </span>
                    ) : 'problem' in result ? (
                        <span className="text-sm">{result.problem}</span>
                    ) : (
                        <span className="text-2xl font-semibold tracking-tight break-words tabular-nums">
                            {result.text}
                        </span>
                    )}
                </output>
                {result !== null && 'value' in result && (
                    <CopyButton
                        value={result.value}
                        label="Copy answer"
                        size="icon"
                        variant="ghost"
                    />
                )}
            </div>
        </section>
    );
}

function format(value: number): string {
    return value.toLocaleString('en', { maximumFractionDigits: 4 });
}

function describeChange(answer: number): string {
    if (answer === 0) {
        return 'No change';
    }

    return `${format(Math.abs(answer))}% ${answer > 0 ? 'increase' : 'decrease'}`;
}
