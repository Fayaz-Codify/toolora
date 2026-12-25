import { Link, usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { useSiteLinks } from '@/components/site/navigation-links';
import { toUrl } from '@/lib/utils';
import { login, register } from '@/routes';
import type { NavItem } from '@/types';

export function SiteFooter() {
    const { name } = usePage().props;
    const { categories, pages } = useSiteLinks();

    return (
        <footer className="bg-brand text-brand-foreground">
            <div className="page-width grid gap-10 py-14 md:grid-cols-[2fr_2fr_1fr_1fr]">
                <div>
                    <p className="flex items-center gap-2 text-lg font-bold tracking-tight">
                        <AppLogoIcon className="size-7" />
                        {name}
                    </p>
                    <p className="mt-3 max-w-xs text-sm text-pretty text-brand-muted">
                        Small tools for images, documents, text, code and
                        everyday sums.
                    </p>
                </div>
                <FooterLinks
                    title="Categories"
                    items={categories}
                    className="grid-cols-2"
                />
                <FooterLinks title="Site" items={pages} />
                <FooterLinks
                    title="Account"
                    items={[
                        { title: 'Log in', href: login() },
                        { title: 'Create an account', href: register() },
                    ]}
                />
            </div>
        </footer>
    );
}

function FooterLinks({
    title,
    items,
    className = '',
}: {
    title: string;
    items: NavItem[];
    className?: string;
}) {
    return (
        <nav aria-label={title}>
            <h2 className="text-sm font-semibold">{title}</h2>
            <ul className={`mt-3 grid gap-x-6 ${className}`}>
                {items.map((item) => (
                    <li key={toUrl(item.href)}>
                        <Link
                            href={item.href}
                            className="inline-block py-1.5 text-sm text-brand-muted hover:text-brand-foreground hover:underline"
                        >
                            {item.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
