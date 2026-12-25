<?php

namespace App\Modules\Tools\Definitions\Text;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class CaseConverter extends ToolDefinition
{
    public function key(): string
    {
        return 'text.case-converter';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Text;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserScript;
    }

    public function input(): InputSpec
    {
        return InputSpec::text(maxCharacters: 500000);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::text();
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Case Converter',
            slug: 'case-converter',
            summary: 'Switch text between upper, lower and title case.',
            description: 'Change the capitalisation of any text, including sentence case and formats used in code such as camelCase.',
            icon: 'case-sensitive',
            keywords: ['case', 'uppercase', 'lowercase', 'title', 'capital', 'text', 'camelcase'],
            aliases: ['uppercase converter', 'lowercase converter', 'title case', 'caps lock fixer'],
        );
    }
}
