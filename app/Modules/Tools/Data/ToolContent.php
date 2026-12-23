<?php

namespace App\Modules\Tools\Data;

/**
 * Default editorial content for a tool.
 *
 * It fills the database row when the tool is first synced. After that the
 * database copy is the one shown to visitors and can be edited freely.
 */
final readonly class ToolContent
{
    /**
     * @param  list<string>  $keywords  Words that describe the job
     * @param  list<string>  $aliases  Other names people search for
     * @param  list<string>  $instructions  Steps, in order
     * @param  list<array{question: string, answer: string}>  $faqs
     */
    public function __construct(
        public string $name,
        public string $slug,
        public string $summary,
        public string $description,
        public string $icon,
        public array $keywords = [],
        public array $aliases = [],
        public array $instructions = [],
        public array $faqs = [],
        public ?string $seoTitle = null,
        public ?string $seoDescription = null,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function toAttributes(): array
    {
        return [
            'name' => $this->name,
            'slug' => $this->slug,
            'summary' => $this->summary,
            'description' => $this->description,
            'icon' => $this->icon,
            'keywords' => $this->keywords,
            'aliases' => $this->aliases,
            'instructions' => $this->instructions,
            'faqs' => $this->faqs,
            'seo_title' => $this->seoTitle,
            'seo_description' => $this->seoDescription,
        ];
    }
}
