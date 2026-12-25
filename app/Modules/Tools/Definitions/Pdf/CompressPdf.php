<?php

namespace App\Modules\Tools\Definitions\Pdf;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class CompressPdf extends ToolDefinition
{
    public function key(): string
    {
        return 'pdf.compress';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Pdf;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::Ghostscript;
    }

    public function input(): InputSpec
    {
        return InputSpec::files(['application/pdf' => ['pdf']], maxFiles: 5, maxFileSizeMb: 50);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['pdf']);
    }

    public function dailyLimit(): int
    {
        return 20;
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Compress PDF',
            slug: 'compress-pdf',
            summary: 'Reduce the size of a PDF.',
            description: 'Shrink the images inside a PDF so that it fits an email or upload limit.',
            icon: 'file-down',
            keywords: ['pdf', 'compress', 'reduce', 'size', 'shrink', 'optimize'],
            aliases: ['pdf compressor', 'reduce pdf size', 'shrink pdf', 'make pdf smaller'],
        );
    }
}
