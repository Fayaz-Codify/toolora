<?php

namespace App\Modules\Tools\Definitions\Pdf;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class SplitPdf extends ToolDefinition
{
    public function key(): string
    {
        return 'pdf.split';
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
        return InputSpec::files(['application/pdf' => ['pdf']], maxFiles: 1, maxFileSizeMb: 50);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['pdf', 'zip']);
    }

    public function dailyLimit(): int
    {
        return 20;
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Split PDF',
            slug: 'split-pdf',
            summary: 'Break a PDF into separate files.',
            description: 'Split a document by page range, or save every page as its own PDF.',
            icon: 'scissors',
            keywords: ['pdf', 'split', 'separate', 'pages', 'extract'],
            aliases: ['pdf splitter', 'separate pdf pages', 'cut pdf'],
        );
    }
}
