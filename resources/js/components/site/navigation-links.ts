import { usePage } from '@inertiajs/react';
import { blog, home, pricing } from '@/routes';
import { show as showCategory } from '@/routes/categories';
import { index as toolsIndex } from '@/routes/tools';
import type { NavItem } from '@/types';

/** Categories with their own place in the header. The rest are in the menu. */
const IN_HEADER = ['image', 'pdf', 'video', 'audio', 'developer', 'ai'];

export type SiteLinks = {
    header: NavItem[];
    categories: NavItem[];
    pages: NavItem[];
};

export function useSiteLinks(): SiteLinks {
    const { categories } = usePage().props.navigation;

    return {
        header: [
            { title: 'Home', href: home() },
            { title: 'All tools', href: toolsIndex() },
            ...categories
                .filter((category) => IN_HEADER.includes(category.key))
                .map((category) => ({
                    title: category.shortName,
                    href: showCategory(category.slug),
                })),
            { title: 'Pricing', href: pricing() },
            { title: 'Blog', href: blog() },
        ],
        categories: categories.map((category) => ({
            title: category.name,
            href: showCategory(category.slug),
        })),
        pages: [
            { title: 'Home', href: home() },
            { title: 'All tools', href: toolsIndex() },
            { title: 'Pricing', href: pricing() },
            { title: 'Blog', href: blog() },
        ],
    };
}
