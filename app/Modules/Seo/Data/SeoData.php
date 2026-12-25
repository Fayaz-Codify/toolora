<?php

namespace App\Modules\Seo\Data;

use Illuminate\Contracts\Support\Arrayable;

/**
 * Everything a page tells search engines and link previews.
 *
 * Passed to the page as the "seo" prop and rendered twice from the same data:
 * by resources/views/partials/seo.blade.php when no SSR server is running, and
 * by the React <SeoHead> component otherwise.
 *
 * @implements Arrayable<string, mixed>
 */
final readonly class SeoData implements Arrayable
{
    /**
     * @param  list<array<string, mixed>>  $structuredData  JSON-LD documents
     */
    public function __construct(
        public string $title,
        public string $description,
        public string $canonical,
        public bool $indexable = true,
        public array $structuredData = [],
    ) {}

    /**
     * @return array{title: string, description: string, canonical: string, indexable: bool, image: string, structuredData: list<string>}
     */
    public function toArray(): array
    {
        return [
            'title' => $this->title,
            'description' => $this->description,
            'canonical' => $this->canonical,
            'indexable' => $this->indexable,
            'image' => asset('og-image.png'),
            'structuredData' => array_map(
                // JSON_HEX_TAG keeps "</script>" in editable content from
                // closing the tag this is printed into.
                fn (array $document): string => json_encode($document, JSON_THROW_ON_ERROR | JSON_HEX_TAG | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
                $this->structuredData,
            ),
        ];
    }
}
