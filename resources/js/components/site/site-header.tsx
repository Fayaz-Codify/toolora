import { Link, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import AppLogo from '@/components/app-logo';
import { SearchDialog } from '@/components/search/search-dialog';
import { useSiteLinks } from '@/components/site/navigation-links';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { dashboard, home, login } from '@/routes';
import type { NavItem } from '@/types';

export function SiteHeader() {
    const { header } = useSiteLinks();
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <header className="sticky top-0 z-40 border-b bg-background">
            <div className="page-width flex h-16 items-center gap-4">
                <Link href={home()} aria-label="Home">
                    <AppLogo />
                </Link>
                <nav
                    aria-label="Main"
                    className="hidden flex-1 justify-center lg:flex"
                >
                    <ul className="flex items-center">
                        {header.map((item) => (
                            <li key={toUrl(item.href)}>
                                <Link
                                    href={item.href}
                                    prefetch
                                    aria-current={
                                        isCurrentUrl(item.href)
                                            ? 'page'
                                            : undefined
                                    }
                                    className="rounded-md px-2.5 py-2 text-sm whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                                >
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="ml-auto flex items-center gap-2 lg:ml-0">
                    <SearchDialog />
                    <AccountLink className="hidden sm:inline-flex" />
                    <MobileMenu />
                </div>
            </div>
        </header>
    );
}

function AccountLink({ className }: { className?: string }) {
    const { user } = usePage().props.auth;

    return (
        <Button asChild className={className}>
            <Link href={user ? dashboard() : login()}>
                {user ? 'Dashboard' : 'Log in'}
            </Link>
        </Button>
    );
}

function MobileMenu() {
    const { categories, pages } = useSiteLinks();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="outline"
                    size="icon"
                    aria-label="Open menu"
                    className="lg:hidden"
                >
                    <Menu />
                </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto p-6">
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription className="sr-only">
                    Pages and tool categories
                </SheetDescription>
                <nav aria-label="Mobile" className="-mx-3 grid gap-6">
                    <MobileLinks items={pages} onNavigate={close} />
                    <div>
                        <h2 className="px-3 text-sm text-muted-foreground">
                            Categories
                        </h2>
                        <MobileLinks items={categories} onNavigate={close} />
                    </div>
                </nav>
                <AccountLink className="mt-auto h-11" />
            </SheetContent>
        </Sheet>
    );
}

function MobileLinks({
    items,
    onNavigate,
}: {
    items: NavItem[];
    onNavigate: () => void;
}) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <ul>
            {items.map((item) => (
                <li key={toUrl(item.href)}>
                    <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={
                            isCurrentUrl(item.href) ? 'page' : undefined
                        }
                        className={cn(
                            'flex min-h-11 items-center rounded-lg px-3',
                            'hover:bg-accent aria-[current=page]:bg-accent aria-[current=page]:font-medium',
                        )}
                    >
                        {item.title}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
