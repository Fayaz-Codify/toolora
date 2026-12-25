import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { CategoryDirectory } from '@/components/home/category-directory';
import { FeaturedTool } from '@/components/home/featured-tool';
import { Hero } from '@/components/home/hero';
import { RecentTools } from '@/components/home/recent-tools';
import { FaqList } from '@/components/site/faq-list';
import { ToolGrid } from '@/components/tools/tool-card';
import { index as toolsIndex } from '@/routes/tools';
import type { CategoryWithTools, Faq, ToolCard, ToolDetails } from '@/types';

type HomeProps = {
    showcase: ToolCard | null;
    popularTools: ToolCard[];
    featuredTools: ToolDetails[];
    recentTools: ToolCard[];
    categories: CategoryWithTools[];
    faqs: Faq[];
};

const REASONS = [
    {
        title: 'Your files stay with you',
        body: 'Tools run in your browser wherever that is possible, so there is nothing to upload and nothing to delete later.',
    },
    {
        title: 'No sign-up wall',
        body: 'Open a tool and start. You only need an account if you want one.',
    },
    {
        title: "Honest about what's ready",
        body: "A tool that is still being built says so, and won't take your file.",
    },
];

export default function Home({
    showcase,
    popularTools,
    featuredTools,
    recentTools,
    categories,
    faqs,
}: HomeProps) {
    const { name } = usePage().props;

    return (
        <>
            <Hero showcase={showcase} />

            <Section
                title="Popular tools"
                action={
                    <Link
                        href={toolsIndex()}
                        prefetch
                        className="text-secondary underline-offset-4 hover:underline"
                    >
                        See all tools
                    </Link>
                }
            >
                <ToolGrid tools={popularTools} />
            </Section>

            <Section title="Browse by category">
                <CategoryDirectory categories={categories} />
            </Section>

            {featuredTools.length > 0 && (
                <Section title="Featured utilities">
                    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                        {featuredTools.map((tool, position) => (
                            <FeaturedTool
                                key={tool.slug}
                                tool={tool}
                                dark={position === 0}
                            />
                        ))}
                    </div>
                </Section>
            )}

            <div className="page-width grid gap-14 pt-20 lg:grid-cols-2 lg:gap-20">
                <section>
                    <SectionTitle>Recently added</SectionTitle>
                    <div className="mt-6">
                        <RecentTools tools={recentTools} />
                    </div>
                </section>
                <section>
                    <SectionTitle>Why choose {name}</SectionTitle>
                    <dl className="mt-6 grid gap-6">
                        {REASONS.map((reason) => (
                            <div key={reason.title}>
                                <dt className="font-semibold">
                                    {reason.title}
                                </dt>
                                <dd className="mt-1 max-w-prose text-pretty text-muted-foreground">
                                    {reason.body}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </div>

            <section className="page-width grid gap-6 py-20 lg:grid-cols-[1fr_2fr] lg:gap-10">
                <SectionTitle>Frequently asked questions</SectionTitle>
                <FaqList faqs={faqs} />
            </section>
        </>
    );
}

function Section({
    title,
    action,
    children,
}: {
    title: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    return (
        <section className="page-width pt-16 lg:pt-20">
            <div className="mb-6 flex items-baseline justify-between gap-4">
                <SectionTitle>{title}</SectionTitle>
                {action}
            </div>
            {children}
        </section>
    );
}

function SectionTitle({ children }: { children: ReactNode }) {
    return (
        <h2 className="text-2xl font-semibold tracking-tight">{children}</h2>
    );
}
