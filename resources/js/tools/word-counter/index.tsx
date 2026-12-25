import { useDeferredValue, useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { WorkspaceProps } from '@/tools/registry';
import { countText, formatReadingTime } from './count-text';

export default function WordCounter({ tool }: WorkspaceProps) {
    const id = useId();
    const [text, setText] = useState('');
    // Lets typing stay smooth while a long text is being counted.
    const counted = useDeferredValue(text);
    const limit = tool.input.maxCharacters;
    const tooLong = counted.length > limit;

    return (
        <div className="grid gap-6 lg:grid-cols-[1fr_16rem]">
            <div>
                <div className="flex min-h-9 items-center justify-between">
                    <label htmlFor={id} className="font-medium">
                        Your text
                    </label>
                    {text !== '' && (
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setText('')}
                        >
                            Clear
                        </Button>
                    )}
                </div>
                <Textarea
                    id={id}
                    dir="auto"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    placeholder="Type or paste your text here"
                    aria-invalid={tooLong}
                    aria-describedby={tooLong ? `${id}-limit` : undefined}
                    className="mt-2 min-h-80 resize-y text-base leading-relaxed md:text-base"
                />
                {tooLong && (
                    <p
                        id={`${id}-limit`}
                        role="alert"
                        className="mt-2 text-sm text-destructive"
                    >
                        This text is longer than {limit.toLocaleString('en')}{' '}
                        characters. Count it in parts.
                    </p>
                )}
            </div>
            <Counts text={tooLong ? '' : counted} />
        </div>
    );
}

function Counts({ text }: { text: string }) {
    const counts = countText(text);
    const rows: [string, string | number][] = [
        ['Characters', counts.characters],
        ['Without spaces', counts.charactersWithoutSpaces],
        ['Sentences', counts.sentences],
        ['Paragraphs', counts.paragraphs],
        ['Reading time', formatReadingTime(counts.readingSeconds)],
    ];

    return (
        <dl className="self-start rounded-xl bg-surface p-5">
            <div className="flex flex-col-reverse border-b border-input pb-4">
                <dt className="text-surface-foreground">Words</dt>
                <dd className="text-5xl font-semibold tracking-tight tabular-nums">
                    {counts.words.toLocaleString('en')}
                </dd>
            </div>
            {rows.map(([label, value]) => (
                <div
                    key={label}
                    className="flex items-baseline justify-between pt-3"
                >
                    <dt className="text-sm text-surface-foreground">{label}</dt>
                    <dd className="font-medium tabular-nums">
                        {typeof value === 'number'
                            ? value.toLocaleString('en')
                            : value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
