<?php

namespace App\Modules\Tools\Definitions\Image;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class JpgToPng extends ToolDefinition
{
    public function key(): string
    {
        return 'image.jpg-to-png';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Image;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserCanvas;
    }

    public function input(): InputSpec
    {
        return InputSpec::files(['image/jpeg' => ['jpg', 'jpeg']], maxFiles: 20, maxFileSizeMb: 25);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['png']);
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'JPG to PNG',
            slug: 'jpg-to-png',
            summary: 'Turn JPG photos into PNG files.',
            description: 'Convert JPG images to the lossless PNG format for editing, or for software that only accepts PNG.',
            icon: 'file-image',
            keywords: ['jpg', 'jpeg', 'png', 'convert', 'image', 'converter'],
            aliases: ['jpeg to png', 'convert jpg to png', 'jpg converter'],
        );
    }
}
