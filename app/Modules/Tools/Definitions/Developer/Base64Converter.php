<?php

namespace App\Modules\Tools\Definitions\Developer;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class Base64Converter extends ToolDefinition
{
    public function key(): string
    {
        return 'developer.base64';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Developer;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserScript;
    }

    public function input(): InputSpec
    {
        return InputSpec::text(maxCharacters: 2000000);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::text();
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Base64 Encoder and Decoder',
            slug: 'base64-encoder-decoder',
            summary: 'Convert text to Base64 and back.',
            description: 'Encode text as Base64 or decode a Base64 string, with support for the URL-safe version.',
            icon: 'binary',
            keywords: ['base64', 'encode', 'decode', 'encoder', 'decoder', 'developer'],
            aliases: ['base64 encode', 'base64 decode', 'base 64 converter'],
        );
    }
}
