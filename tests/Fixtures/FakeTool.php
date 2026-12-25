<?php

namespace Tests\Fixtures;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Contracts\ToolProcessor;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class FakeTool extends ToolDefinition
{
    /**
     * @param  class-string<ToolProcessor>|null  $processor
     */
    public function __construct(
        private readonly string $key = 'text.fake',
        private readonly string $slug = 'fake',
        private readonly ProcessingEngine $engine = ProcessingEngine::BrowserScript,
        private readonly ?string $workspace = null,
        private readonly ?string $processor = null,
    ) {}

    public function key(): string
    {
        return $this->key;
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Text;
    }

    public function engine(): ProcessingEngine
    {
        return $this->engine;
    }

    public function input(): InputSpec
    {
        return InputSpec::text(maxCharacters: 100);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::text();
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Fake Tool',
            slug: $this->slug,
            summary: 'Only exists in tests.',
            description: 'Only exists in tests.',
            icon: 'type',
        );
    }

    public function workspace(): ?string
    {
        return $this->workspace;
    }

    public function processor(): ?string
    {
        return $this->processor;
    }
}
