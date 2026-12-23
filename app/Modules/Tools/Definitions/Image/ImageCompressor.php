<?php

namespace App\Modules\Tools\Definitions\Image;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class ImageCompressor extends ToolDefinition
{
    public function key(): string
    {
        return 'image.compressor';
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
        return OutputSpec::files(['jpg', 'webp']);
    }

    public function workspace(): string
    {
        return 'image-compressor';
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Image Compressor',
            slug: 'image-compressor',
            summary: 'Make JPG, PNG and WebP images smaller.',
            description: 'Pick a quality level and compress up to 20 images in one go. You see the size of every file before and after, so you can decide what is worth downloading.',
            icon: 'image-down',
            keywords: ['compress', 'image', 'photo', 'picture', 'size', 'reduce', 'jpg', 'jpeg', 'png', 'webp', 'optimize'],
            aliases: ['photo compressor', 'reduce image size', 'shrink image', 'image optimizer', 'compress jpeg', 'compress png'],
            instructions: [
                'Drop your images into the box, or choose them from your device.',
                'Set the quality. 75 suits most photos; go lower for smaller files.',
                'Choose Compress and compare the sizes.',
                'Download images one at a time, or all of them as a ZIP file.',
            ],
            faqs: [
                [
                    'question' => 'Are my images uploaded?',
                    'answer' => 'No. The compression runs in your browser, so the images never leave your device.',
                ],
                [
                    'question' => 'Why did my PNG come back as a WebP?',
                    'answer' => 'With the automatic format, PNG files become WebP because it keeps transparency and is usually much smaller. Choose JPG if you need a file that opens in older software. Transparent areas turn white in a JPG.',
                ],
                [
                    'question' => 'What happens if a file can\'t be made smaller?',
                    'answer' => 'You are told that the original is already the smaller one, and there is nothing to download for that file. Lower the quality or pick another format to try again.',
                ],
                [
                    'question' => 'Is photo information such as location kept?',
                    'answer' => 'No. Camera details and GPS location stored in the photo are removed, because the image is saved again from its pixels.',
                ],
            ],
            seoTitle: 'Image Compressor: shrink JPG, PNG and WebP files',
            seoDescription: 'Compress up to 20 JPG, PNG or WebP images at once in your browser. Choose the quality, compare sizes and download. Nothing is uploaded.',
        );
    }
}
