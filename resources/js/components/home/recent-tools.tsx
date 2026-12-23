import { Link } from '@inertiajs/react';
import { formatDate } from '@/lib/format';
import { show } from '@/routes/tools';
import type { ToolCard } from '@/types';

export function RecentTools({ tools }: { tools: ToolCard[] }) {
    return (
        <ul className="divide-y border-y">
            {tools.map((tool) => (
                <li key={tool.slug}>
                    <Link
                        href={show(tool.slug)}
                        className="group flex items-baseline justify-between gap-4 py-3.5"
                    >
                        <span>
                            <span className="font-medium group-hover:text-secondary">
                                {tool.name}
                            </span>
                            <span className="ml-3 text-sm text-muted-foreground">
                                {tool.category}
                            </span>
                        </span>
                        {tool.releasedAt && (
                            <time
                                dateTime={tool.releasedAt}
                                className="text-sm whitespace-nowrap text-muted-foreground"
                            >
                                {formatDate(tool.releasedAt)}
                            </time>
                        )}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
