import { Link } from '@inertiajs/react';
import { InDevelopmentBadge } from '@/components/tools/in-development-badge';
import { ToolIcon } from '@/components/tools/tool-icon';
import { cn } from '@/lib/utils';
import { show } from '@/routes/tools';
import type { ToolCard as ToolCardData } from '@/types';

export function ToolCard({ tool }: { tool: ToolCardData }) {
    return (
        <Link
            href={show(tool.slug)}
            prefetch
            className="group flex h-full flex-col rounded-xl border bg-card p-5 transition-colors outline-none hover:border-secondary focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            <span className="flex h-7 items-start justify-between gap-2">
                <ToolIcon
                    name={tool.icon}
                    className={cn(
                        'size-6',
                        tool.available
                            ? 'text-secondary'
                            : 'text-muted-foreground',
                    )}
                />
                {!tool.available && <InDevelopmentBadge />}
            </span>
            <h3 className="mt-4 font-semibold group-hover:text-secondary">
                {tool.name}
            </h3>
            <p className="mt-1 text-sm text-pretty text-muted-foreground">
                {tool.summary}
            </p>
        </Link>
    );
}

export function ToolGrid({
    tools,
    className,
}: {
    tools: ToolCardData[];
    className?: string;
}) {
    return (
        <ul
            className={cn(
                'grid gap-4 sm:grid-cols-2 lg:grid-cols-4',
                className,
            )}
        >
            {tools.map((tool) => (
                <li key={tool.slug}>
                    <ToolCard tool={tool} />
                </li>
            ))}
        </ul>
    );
}
