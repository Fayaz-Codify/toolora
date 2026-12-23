<?php

namespace App\Modules\Tools\Definitions\Image;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class WebpConverter extends ToolDefinition
{
    public function key(): string
    {
        return 'image.webp-converter';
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
        return InputSpec::files([
            'image/jpeg' => ['jpg', 'jpeg'],
            'image/png' => ['png'],
            'image/webp' => ['webp'],
        ], maxFiles: 20, maxFileSizeMb: 25);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['jpg', 'png', 'webp']);
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'WebP Converter',
            slug: 'webp-converter',
            summary: 'Convert images to and from WebP.',
            description: 'Create WebP files for the web, or turn a WebP you were sent into a JPG or PNG.',
            icon: 'replace',
            keywords: ['webp', 'convert', 'jpg', 'png', 'image', 'converter'],
            aliases: ['webp to jpg', 'webp to png', 'jpg to webp', 'png to webp'],
        );
    }
}
