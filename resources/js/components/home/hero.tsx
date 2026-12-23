import { Link, usePage } from '@inertiajs/react';
import { ToolSearch } from '@/components/search/tool-search';
import { cn } from '@/lib/utils';
import { index as toolsIndex, show } from '@/routes/tools';
import { PasswordGenerator } from '@/tools/password-generator/password-generator';
import type { ToolCard } from '@/types';

export function Hero({ showcase }: { showcase: ToolCard | null }) {
    const { popularSearches } = usePage().props.navigation;

    return (
        <section className="bg-surface">
            <div
                className={cn(
                    'page-width grid items-center gap-12 py-14 lg:py-20',
                    showcase && 'lg:grid-cols-[1.25fr_1fr] lg:gap-16',
                )}
            >
                <div className="max-w-2xl">
                    <h1 className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        The right tool for every small digital job
                    </h1>
                    <p className="mt-5 max-w-xl text-lg text-pretty text-surface-foreground">
                        Compress an image, tidy up some JSON, make a password.
                        Open the tool, get it done and move on. No account
                        needed.
                    </p>
                    <ToolSearch className="mt-8" />
                    <div className="mt-4 flex flex-wrap items-baseline gap-x-4 text-sm">
                        <h2 className="text-surface-foreground">
                            Popular searches
                        </h2>
                        {popularSearches.map((term) => (
                            <Link
                                key={term}
                                href={toolsIndex({ query: { q: term } })}
                                className="py-1.5 underline decoration-input underline-offset-4 hover:decoration-current"
                            >
                                {term}
                            </Link>
                        ))}
                    </div>
                </div>

                {showcase && (
                    <section
                        aria-labelledby="showcase"
                        className="rounded-2xl border bg-card p-5 sm:p-6"
                    >
                        <div className="mb-4 flex items-baseline justify-between gap-4">
                            <h2 id="showcase" className="font-semibold">
                                {showcase.name}
                            </h2>
                            <Link
                                href={show(showcase.slug)}
                                className="text-sm text-secondary underline-offset-4 hover:underline"
                            >
                                Open full page
                            </Link>
                        </div>
                        <PasswordGenerator />
                    </section>
                )}
            </div>
        </section>
    );
}
