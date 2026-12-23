import { Link } from '@inertiajs/react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { FaqList } from '@/components/site/faq-list';
import { InDevelopmentBadge } from '@/components/tools/in-development-badge';
import { ProcessingNote } from '@/components/tools/processing-note';
import { ToolIcon } from '@/components/tools/tool-icon';
import { ToolWorkspace } from '@/components/tools/tool-workspace';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';
import { show as showCategory } from '@/routes/categories';
import { index as toolsIndex, show as showTool } from '@/routes/tools';
import type { CategorySummary, ToolCard, ToolDetails } from '@/types';

type ToolPageProps = {
    tool: ToolDetails;
    category: CategorySummary;
    relatedTools: ToolCard[];
};

/** Shared by every tool. The working part comes from resources/js/tools. */
export default function ToolPage({
    tool,
    category,
    relatedTools,
}: ToolPageProps) {
    return (
        <>
            <div className="bg-surface pb-28">
                <div className="page-width pt-8">
                    <Breadcrumbs
                        breadcrumbs={[
                            { title: 'Home', href: home() },
                            {
                                title: category.name,
                                href: showCategory(category.slug),
                            },
                            { title: tool.name, href: showTool(tool.slug) },
                        ]}
                    />
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                        {tool.name}
                    </h1>
                    <p className="mt-2 max-w-2xl text-lg text-pretty text-surface-foreground">
                        {tool.summary}
                    </p>
                </div>
            </div>

            <div className="page-width -mt-20">
                <section
                    aria-label={tool.name}
                    className="rounded-2xl border bg-card p-4 sm:p-6 lg:p-8"
                >
                    {tool.available ? (
                        // The key gives each tool a fresh start when moving
                        // from one tool page to another.
                        <ToolWorkspace key={tool.slug} tool={tool} />
                    ) : (
                        <NotReady />
                    )}
                </section>
            </div>

            <div className="page-width grid gap-12 py-14 lg:grid-cols-[1fr_20rem] lg:gap-16">
                <div className="grid content-start gap-12">
                    <section>
                        <h2 className="text-xl font-semibold tracking-tight">
                            About this tool
                        </h2>
                        <p className="mt-3 max-w-prose text-pretty">
                            {tool.description}
                        </p>
                    </section>

                    {tool.instructions.length > 0 && (
                        <section>
                            <h2 className="text-xl font-semibold tracking-tight">
                                How to use it
                            </h2>
                            <ol className="mt-3 grid max-w-prose list-decimal gap-2 pl-5 marker:text-muted-foreground">
                                {tool.instructions.map((step) => (
                                    <li key={step} className="pl-1.5">
                                        {step}
                                    </li>
                                ))}
                            </ol>
                        </section>
                    )}

                    {tool.faqs.length > 0 && (
                        <section>
                            <h2 className="mb-4 text-xl font-semibold tracking-tight">
                                Questions and answers
                            </h2>
                            <FaqList faqs={tool.faqs} />
                        </section>
                    )}
                </div>

                <aside className="grid content-start gap-10">
                    <ProcessingNote
                        type={tool.processingType}
                        available={tool.available}
                    />
                    {relatedTools.length > 0 && (
                        <RelatedTools tools={relatedTools} />
                    )}
                </aside>
            </div>
        </>
    );
}

function NotReady() {
    return (
        <div className="flex min-h-56 flex-col items-center justify-center text-center">
            <h2 className="text-xl font-semibold tracking-tight">
                This tool isn't ready yet
            </h2>
            <p className="mt-2 max-w-md text-pretty text-muted-foreground">
                It is still being built, so it can't take any input. It will
                open on this page once it works.
            </p>
            <Button asChild className="mt-5 h-11 px-5">
                <Link href={toolsIndex()}>See tools you can use now</Link>
            </Button>
        </div>
    );
}

function RelatedTools({ tools }: { tools: ToolCard[] }) {
    return (
        <section>
            <h2 className="font-semibold">Related tools</h2>
            <ul className="mt-3 divide-y border-y">
                {tools.map((tool) => (
                    <li key={tool.slug}>
                        <Link
                            href={showTool(tool.slug)}
                            prefetch
                            className="group flex items-center gap-3 py-3"
                        >
                            <ToolIcon
                                name={tool.icon}
                                className="size-5 shrink-0 text-secondary"
                            />
                            <span className="flex-1 group-hover:text-secondary">
                                {tool.name}
                            </span>
                            {!tool.available && <InDevelopmentBadge />}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
