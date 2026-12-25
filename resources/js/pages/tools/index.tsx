import { Link } from '@inertiajs/react';
import { ToolSearch } from '@/components/search/tool-search';
import { ToolGrid } from '@/components/tools/tool-card';
import { pluralize } from '@/lib/format';
import { show as showCategory } from '@/routes/categories';
import { index as toolsIndex } from '@/routes/tools';
import type { CategoryWithTools, ToolCard } from '@/types';

type ToolsIndexProps = {
    search: string;
    /** Null when nothing was searched for. */
    results: ToolCard[] | null;
    categories: CategoryWithTools[];
};

export default function ToolsIndex({
    search,
    results,
    categories,
}: ToolsIndexProps) {
    const tools = categories.flatMap((category) => category.tools);
    const ready = tools.filter((tool) => tool.available).length;

    return (
        <>
            <div className="bg-surface">
                <div className="page-width py-10 lg:py-14">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        All tools
                    </h1>
                    <p className="mt-2 text-surface-foreground">
                        {pluralize(ready, 'tool')} ready to use, with{' '}
                        {tools.length - ready} more in development.
                    </p>
                    {/* A new key resets the box when the search changes. */}
                    <ToolSearch
                        key={search}
                        defaultValue={search}
                        className="mt-6 max-w-2xl"
                    />
                </div>
            </div>

            {results ? (
                <SearchResults search={search} results={results} />
            ) : (
                <div className="page-width divide-y py-4">
                    {categories.map((category) => (
                        <section
                            key={category.slug}
                            className="grid gap-x-10 gap-y-5 py-10 lg:grid-cols-[15rem_1fr]"
                        >
                            <div>
                                <h2 className="text-xl font-semibold tracking-tight">
                                    <Link
                                        href={showCategory(category.slug)}
                                        prefetch
                                        className="hover:text-secondary"
                                    >
                                        {category.name}
                                    </Link>
                                </h2>
                                <p className="mt-1 text-pretty text-muted-foreground">
                                    {category.description}
                                </p>
                            </div>
                            <ToolGrid
                                tools={category.tools}
                                className="lg:grid-cols-3"
                            />
                        </section>
                    ))}
                </div>
            )}
        </>
    );
}

function SearchResults({
    search,
    results,
}: {
    search: string;
    results: ToolCard[];
}) {
    return (
        <section className="page-width min-h-96 py-12">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2 className="text-xl font-semibold tracking-tight">
                    {pluralize(results.length, 'result')} for “{search}”
                </h2>
                <Link
                    href={toolsIndex()}
                    className="text-secondary underline-offset-4 hover:underline"
                >
                    Show all tools
                </Link>
            </div>
            {results.length > 0 ? (
                <ToolGrid tools={results} />
            ) : (
                <p className="max-w-prose text-muted-foreground">
                    Try a shorter or more general word, such as “image”, “pdf”
                    or “text”.
                </p>
            )}
        </section>
    );
}
