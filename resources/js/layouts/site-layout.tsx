import type { ReactNode } from 'react';
import { SeoHead } from '@/components/site/seo-head';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

/** Header, footer and metadata shared by every public page. */
export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-svh flex-col">
            <SeoHead />
            <a
                href="#content"
                className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
            >
                Skip to content
            </a>
            <SiteHeader />
            <main id="content" className="flex-1">
                {children}
            </main>
            <SiteFooter />
        </div>
    );
}
