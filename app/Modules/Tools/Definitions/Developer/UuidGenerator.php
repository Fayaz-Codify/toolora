<?php

namespace App\Modules\Tools\Definitions\Developer;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class UuidGenerator extends ToolDefinition
{
    public function key(): string
    {
        return 'developer.uuid';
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
        return InputSpec::fields();
    }

    public function output(): OutputSpec
    {
        return OutputSpec::text();
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'UUID Generator',
            slug: 'uuid-generator',
            summary: 'Create one or many UUIDs.',
            description: 'Generate random (v4) or time-ordered (v7) identifiers, one at a time or in bulk.',
            icon: 'fingerprint',
            keywords: ['uuid', 'guid', 'identifier', 'unique', 'id', 'random', 'developer'],
            aliases: ['guid generator', 'random uuid', 'uuid v4', 'uuid v7'],
        );
    }
}
