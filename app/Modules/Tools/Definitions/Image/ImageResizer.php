<?php

namespace App\Modules\Tools\Definitions\Image;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class ImageResizer extends ToolDefinition
{
    public function key(): string
    {
        return 'image.resizer';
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
            name: 'Image Resizer',
            slug: 'image-resizer',
            summary: 'Change the width and height of an image.',
            description: 'Set exact pixel dimensions or scale by percentage, with the proportions locked if you want them to be.',
            icon: 'scaling',
            keywords: ['resize', 'image', 'photo', 'dimensions', 'width', 'height', 'pixels', 'scale'],
            aliases: ['change image size', 'photo resizer', 'scale image', 'image dimensions'],
        );
    }
}
