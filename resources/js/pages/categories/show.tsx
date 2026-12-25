import { Link } from '@inertiajs/react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ToolGrid } from '@/components/tools/tool-card';
import { ToolIcon } from '@/components/tools/tool-icon';
import { home } from '@/routes';
import { show } from '@/routes/categories';
import { index as toolsIndex } from '@/routes/tools';
import type { CategorySummary, CategoryWithTools } from '@/types';

type CategoryPageProps = {
    category: CategoryWithTools;
    otherCategories: CategorySummary[];
};

export default function CategoryPage({
    category,
    otherCategories,
}: CategoryPageProps) {
    return (
        <>
            <div className="bg-surface">
                <div className="page-width py-8 lg:pb-12">
                    <Breadcrumbs
                        breadcrumbs={[
                            { title: 'Home', href: home() },
                            { title: 'All tools', href: toolsIndex() },
                            {
                                title: category.name,
                                href: show(category.slug),
                            },
                        ]}
                    />
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                        {category.name}
                    </h1>
                    <p className="mt-2 max-w-2xl text-lg text-pretty text-surface-foreground">
                        {category.description}
                    </p>
                </div>
            </div>

            <div className="page-width py-12">
                <h2 className="sr-only">Tools</h2>
                <ToolGrid tools={category.tools} />
            </div>

            <nav aria-labelledby="other" className="page-width pt-4 pb-16">
                <h2 id="other" className="text-xl font-semibold tracking-tight">
                    Other categories
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                    {otherCategories.map((other) => (
                        <li key={other.slug}>
                            <Link
                                href={show(other.slug)}
                                prefetch
                                className="flex min-h-11 items-center gap-2 rounded-lg border px-4 hover:border-secondary hover:text-secondary"
                            >
                                <ToolIcon
                                    name={other.icon}
                                    className="size-4 text-secondary"
                                />
                                {other.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
}
