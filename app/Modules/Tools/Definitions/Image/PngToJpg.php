<?php

namespace App\Modules\Tools\Definitions\Image;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class PngToJpg extends ToolDefinition
{
    public function key(): string
    {
        return 'image.png-to-jpg';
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
        return InputSpec::files(['image/png' => ['png']], maxFiles: 20, maxFileSizeMb: 25);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['jpg']);
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'PNG to JPG',
            slug: 'png-to-jpg',
            summary: 'Turn PNG images into JPG files.',
            description: 'Convert PNG images to JPG for smaller files that open everywhere, with a background colour of your choice behind transparent areas.',
            icon: 'file-image',
            keywords: ['png', 'jpg', 'jpeg', 'convert', 'image', 'converter'],
            aliases: ['png to jpeg', 'convert png to jpg', 'png converter'],
        );
    }
}
