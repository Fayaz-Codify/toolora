<?php

namespace App\Modules\Tools\Definitions\Generators;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class QrCodeGenerator extends ToolDefinition
{
    public function key(): string
    {
        return 'generator.qr-code';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Generators;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserScript;
    }

    public function input(): InputSpec
    {
        return InputSpec::text(maxCharacters: 2000);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['png', 'svg']);
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'QR Code Generator',
            slug: 'qr-code-generator',
            summary: 'Turn a link or text into a QR code.',
            description: 'Create a QR code for a link, some text or your Wi-Fi details, and save it as a PNG or SVG.',
            icon: 'qr-code',
            keywords: ['qr', 'code', 'generator', 'link', 'url', 'wifi', 'barcode'],
            aliases: ['qr maker', 'create qr code', 'qr code maker', 'wifi qr code'],
        );
    }
}
