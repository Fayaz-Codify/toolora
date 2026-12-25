import { Head, usePage } from '@inertiajs/react';
import type { SeoData } from '@/types';

/**
 * Metadata for public pages, from the "seo" prop their controller sends.
 *
 * The head-keys match resources/views/partials/seo.blade.php, which prints the
 * same tags when no SSR server is running.
 */
export function SeoHead() {
    const page = usePage<{ seo?: SeoData }>();
    const { name, seo } = page.props;

    if (!seo) {
        return null;
    }

    return (
        <Head title={seo.title}>
            <meta
                head-key="description"
                name="description"
                content={seo.description}
            />
            <link head-key="canonical" rel="canonical" href={seo.canonical} />
            {!seo.indexable && (
                <meta
                    head-key="robots"
                    name="robots"
                    content="noindex, follow"
                />
            )}
            <meta
                head-key="og:site_name"
                property="og:site_name"
                content={name}
            />
            <meta head-key="og:type" property="og:type" content="website" />
            <meta head-key="og:title" property="og:title" content={seo.title} />
            <meta
                head-key="og:description"
                property="og:description"
                content={seo.description}
            />
            <meta head-key="og:url" property="og:url" content={seo.canonical} />
            <meta head-key="og:image" property="og:image" content={seo.image} />
            <meta
                head-key="twitter:card"
                name="twitter:card"
                content="summary_large_image"
            />
            {seo.structuredData.map((document, index) => (
                <script
                    key={index}
                    head-key={`structured-data-${index}`}
                    type="application/ld+json"
                    // SeoData escapes "<", so content can't close the tag.
                    dangerouslySetInnerHTML={{ __html: document }}
                />
            ))}
        </Head>
    );
}
