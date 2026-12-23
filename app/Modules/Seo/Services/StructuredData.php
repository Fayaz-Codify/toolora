<?php

namespace App\Modules\Seo\Services;

use App\Modules\Tools\Models\Tool;

/**
 * Builds schema.org documents.
 */
class StructuredData
{
    private const CONTEXT = 'https://schema.org';

    /**
     * @return array<string, mixed>
     */
    public function website(): array
    {
        return [
            '@context' => self::CONTEXT,
            '@type' => 'WebSite',
            'name' => config('app.name'),
            'url' => route('home'),
        ];
    }

    /**
     * @param  list<array{name: string, url: string}>  $crumbs
     * @return array<string, mixed>
     */
    public function breadcrumbs(array $crumbs): array
    {
        return [
            '@context' => self::CONTEXT,
            '@type' => 'BreadcrumbList',
            'itemListElement' => array_map(
                fn (array $crumb, int $index): array => [
                    '@type' => 'ListItem',
                    'position' => $index + 1,
                    'name' => $crumb['name'],
                    'item' => $crumb['url'],
                ],
                $crumbs,
                array_keys($crumbs),
            ),
        ];
    }

    /**
     * @param  list<array{question: string, answer: string}>  $faqs
     * @return array<string, mixed>
     */
    public function faqs(array $faqs): array
    {
        return [
            '@context' => self::CONTEXT,
            '@type' => 'FAQPage',
            'mainEntity' => array_map(fn (array $faq): array => [
                '@type' => 'Question',
                'name' => $faq['question'],
                'acceptedAnswer' => ['@type' => 'Answer', 'text' => $faq['answer']],
            ], $faqs),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function tool(Tool $tool): array
    {
        return [
            '@context' => self::CONTEXT,
            '@type' => 'WebApplication',
            'name' => $tool->name,
            'description' => $tool->summary,
            'url' => route('tools.show', $tool->slug),
            'applicationCategory' => 'UtilitiesApplication',
            'operatingSystem' => 'Any',
            'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
        ];
    }
}
