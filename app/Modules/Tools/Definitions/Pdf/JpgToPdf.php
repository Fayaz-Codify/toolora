<?php

namespace App\Modules\Tools\Definitions\Pdf;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class JpgToPdf extends ToolDefinition
{
    public function key(): string
    {
        return 'pdf.jpg-to-pdf';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Pdf;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserScript;
    }

    public function input(): InputSpec
    {
        return InputSpec::files(['image/jpeg' => ['jpg', 'jpeg']], maxFiles: 50, maxFileSizeMb: 25);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['pdf']);
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'JPG to PDF',
            slug: 'jpg-to-pdf',
            summary: 'Put JPG images into a PDF.',
            description: 'Collect photos or scans into one PDF, one image to a page.',
            icon: 'file-stack',
            keywords: ['jpg', 'jpeg', 'pdf', 'image', 'photo', 'scan', 'convert'],
            aliases: ['image to pdf', 'jpeg to pdf', 'photo to pdf', 'picture to pdf'],
        );
    }
}
