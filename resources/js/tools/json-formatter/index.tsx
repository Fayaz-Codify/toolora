import { CircleCheck, Download } from 'lucide-react';
import { useDeferredValue, useId, useRef, useState } from 'react';
import { ChoiceGroup } from '@/components/tools/choice-group';
import { CopyButton } from '@/components/tools/copy-button';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { downloadBlob } from '@/lib/download';
import type { WorkspaceProps } from '@/tools/registry';
import { formatJson } from './format-json';
import type { JsonProblem } from './format-json';

const LAYOUTS = [
    { value: 'two', label: '2 spaces' },
    { value: 'four', label: '4 spaces' },
    { value: 'tab', label: 'Tab' },
    { value: 'minify', label: 'Minify' },
] as const;

type Layout = (typeof LAYOUTS)[number]['value'];

const INDENT: Record<Layout, string | null> = {
    two: '  ',
    four: '    ',
    tab: '\t',
    minify: null,
};

const EXAMPLE =
    '{"order":10483,"paid":true,"customer":{"name":"Amina","city":"Lahore"},"items":[{"sku":"A-12","qty":2},{"sku":"C-07","qty":1}]}';

export default function JsonFormatter({ tool }: WorkspaceProps) {
    const id = useId();
    const source = useRef<HTMLTextAreaElement>(null);
    const [text, setText] = useState('');
    const [layout, setLayout] = useState<Layout>('two');
    // Lets typing stay smooth while a long document is being formatted.
    const checked = useDeferredValue(text);

    const limit = tool.input.maxCharacters;
    const tooLong = checked.length > limit;
    const result =
        checked.trim() === '' || tooLong
            ? null
            : formatJson(checked, INDENT[layout]);
    const output = result?.ok ? result.output : '';
    const problem = result && !result.ok ? result.problem : null;

    const showProblem = (offset: number) => {
        source.current?.focus();
        source.current?.setSelectionRange(offset, offset + 1);
    };

    return (
        <div className="grid gap-6">
            <ChoiceGroup
                label="Layout"
                choices={LAYOUTS}
                value={layout}
                onChange={setLayout}
            />

            <div className="grid gap-6 lg:grid-cols-2">
                <div>
                    <div className="flex min-h-9 items-center justify-between">
                        <label htmlFor={`${id}-source`} className="font-medium">
                            Your JSON
                        </label>
                        {text === '' ? (
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setText(EXAMPLE)}
                            >
                                Try an example
                            </Button>
                        ) : (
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
                        ref={source}
                        id={`${id}-source`}
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        placeholder='{"paste": "your JSON here"}'
                        spellCheck={false}
                        autoCapitalize="off"
                        autoCorrect="off"
                        aria-invalid={problem !== null || tooLong}
                        aria-describedby={`${id}-status`}
                        className="mt-2 h-96 resize-y font-mono leading-relaxed"
                    />
                </div>

                <div>
                    <div className="flex min-h-9 items-center justify-between gap-2">
                        <label htmlFor={`${id}-output`} className="font-medium">
                            Result
                        </label>
                        {output !== '' && (
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() =>
                                        downloadBlob(
                                            new Blob([output], {
                                                type: 'application/json',
                                            }),
                                            'formatted.json',
                                        )
                                    }
                                >
                                    <Download />
                                    Download
                                </Button>
                                <CopyButton value={output} />
                            </div>
                        )}
                    </div>
                    <Textarea
                        id={`${id}-output`}
                        readOnly
                        value={output}
                        spellCheck={false}
                        className="mt-2 h-96 resize-y bg-surface font-mono leading-relaxed"
                    />
                </div>
            </div>

            <div id={`${id}-status`} aria-live="polite" className="min-h-9">
                {tooLong && (
                    <p className="text-destructive">
                        This is more than {limit.toLocaleString('en')}{' '}
                        characters. Try a smaller part of it.
                    </p>
                )}
                {problem && (
                    <Problem
                        problem={problem}
                        onShow={() => showProblem(problem.offset)}
                    />
                )}
                {result?.ok && (
                    <p className="flex min-h-9 items-center gap-2">
                        <CircleCheck
                            aria-hidden="true"
                            className="size-5 text-secondary"
                        />
                        This is valid JSON.
                    </p>
                )}
            </div>
        </div>
    );
}

function Problem({
    problem,
    onShow,
}: {
    problem: JsonProblem;
    onShow: () => void;
}) {
    return (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
                <strong className="font-semibold text-destructive">
                    Line {problem.line}, column {problem.column}:
                </strong>{' '}
                {problem.message}
            </p>
            <Button type="button" variant="outline" size="sm" onClick={onShow}>
                Show me where
            </Button>
        </div>
    );
}
