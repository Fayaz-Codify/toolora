import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { describeFormats } from '@/lib/file-validation';
import { cn } from '@/lib/utils';
import { show } from '@/routes/tools';
import { formatJson } from '@/tools/json-formatter/format-json';
import type { ToolDetails, ToolInput } from '@/types';

/** A large panel for one tool. The first one on the page is the dark one. */
export function FeaturedTool({
    tool,
    dark = false,
}: {
    tool: ToolDetails;
    dark?: boolean;
}) {
    return (
        <article
            className={cn(
                'flex flex-col rounded-2xl p-6 sm:p-8',
                dark ? 'bg-brand text-brand-foreground' : 'bg-surface',
            )}
        >
            <h3 className="text-2xl font-semibold tracking-tight">
                {tool.name}
            </h3>
            <p
                className={cn(
                    'mt-2 max-w-prose text-pretty',
                    dark ? 'text-brand-muted' : 'text-surface-foreground',
                )}
            >
                {tool.description}
            </p>
            {tool.workspace === 'json-formatter' && <JsonExample dark={dark} />}
            {tool.input.kind === 'files' && (
                <FileFacts input={tool.input} dark={dark} />
            )}
            <div className="mt-auto pt-8">
                <Button
                    asChild
                    className={cn(
                        'h-11 px-5',
                        dark && 'bg-white text-brand hover:bg-white/90',
                    )}
                >
                    <Link href={show(tool.slug)} prefetch>
                        Open {tool.name}
                    </Link>
                </Button>
            </div>
        </article>
    );
}

const SAMPLE = '{"order":10483,"paid":true}';

/** Real output: the sample goes through the same code as the tool. */
function JsonExample({ dark }: { dark: boolean }) {
    const result = formatJson(SAMPLE, '  ');
    const box = cn(
        'overflow-x-auto rounded-lg px-4 py-3 leading-relaxed',
        dark ? 'bg-black/20' : 'border bg-card',
    );

    return (
        <div className="mt-6 grid gap-3 font-mono text-sm">
            <pre className={box}>{SAMPLE}</pre>
            <pre className={box}>{result.ok && result.output}</pre>
        </div>
    );
}

function FileFacts({ input, dark }: { input: ToolInput; dark: boolean }) {
    const facts = [
        ['Works with', describeFormats(input)],
        ['Files at once', `Up to ${input.maxFiles}`],
        ['File size', `Up to ${input.maxFileSizeMb} MB each`],
    ];

    return (
        <dl className="mt-6">
            {facts.map(([label, value]) => (
                <div
                    key={label}
                    className={cn(
                        'flex justify-between gap-4 border-t py-3',
                        dark ? 'border-white/20' : 'border-input',
                    )}
                >
                    <dt
                        className={
                            dark
                                ? 'text-brand-muted'
                                : 'text-surface-foreground'
                        }
                    >
                        {label}
                    </dt>
                    <dd className="text-right font-medium">{value}</dd>
                </div>
            ))}
        </dl>
    );
}
