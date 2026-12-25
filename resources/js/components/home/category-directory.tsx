import { Link } from '@inertiajs/react';
import { ToolIcon } from '@/components/tools/tool-icon';
import { show as showCategory } from '@/routes/categories';
import { show as showTool } from '@/routes/tools';
import type { CategoryWithTools } from '@/types';

const TOOLS_SHOWN = 4;

export function CategoryDirectory({
    categories,
}: {
    categories: CategoryWithTools[];
}) {
    return (
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
                <li key={category.slug} className="border-t pt-5">
                    <h3 className="font-semibold">
                        <Link
                            href={showCategory(category.slug)}
                            prefetch
                            className="flex items-center gap-2.5 hover:text-secondary"
                        >
                            <ToolIcon
                                name={category.icon}
                                className="size-5 text-secondary"
                            />
                            {category.name}
                        </Link>
                    </h3>
                    <p className="mt-2 text-sm text-pretty text-muted-foreground">
                        {category.description}
                    </p>
                    <ul className="mt-3 text-sm">
                        {category.tools.slice(0, TOOLS_SHOWN).map((tool) => (
                            <li key={tool.slug}>
                                <Link
                                    href={showTool(tool.slug)}
                                    className="inline-block py-1 underline decoration-border underline-offset-4 hover:decoration-current"
                                >
                                    {tool.name}
                                </Link>
                                {!tool.available && (
                                    <span className="ml-2 text-muted-foreground">
                                        in development
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </li>
            ))}
        </ul>
    );
}
