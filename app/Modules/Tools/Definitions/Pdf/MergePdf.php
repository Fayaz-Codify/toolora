<?php

namespace App\Modules\Tools\Definitions\Pdf;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class MergePdf extends ToolDefinition
{
    public function key(): string
    {
        return 'pdf.merge';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Pdf;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::Qpdf;
    }

    public function input(): InputSpec
    {
        return InputSpec::files(['application/pdf' => ['pdf']], maxFiles: 20, maxFileSizeMb: 50);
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
            name: 'Merge PDF',
            slug: 'merge-pdf',
            summary: 'Join several PDFs into one document.',
            description: 'Put PDF files in the order you want and combine them into a single document.',
            icon: 'combine',
            keywords: ['pdf', 'merge', 'combine', 'join', 'documents'],
            aliases: ['combine pdf', 'join pdf', 'pdf merger', 'pdf joiner'],
        );
    }
}
