<?php

namespace App\Modules\Tools\Definitions\Developer;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class JsonFormatter extends ToolDefinition
{
    public function key(): string
    {
        return 'developer.json-formatter';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Developer;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserScript;
    }

    public function input(): InputSpec
    {
        return InputSpec::text(maxCharacters: 2000000);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::text();
    }

    public function workspace(): string
    {
        return 'json-formatter';
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'JSON Formatter',
            slug: 'json-formatter',
            summary: 'Tidy up JSON and find mistakes in it.',
            description: 'Paste JSON to indent it or squeeze it onto one line. If something is wrong, you see the line, the column and what was expected there.',
            icon: 'braces',
            keywords: ['json', 'format', 'beautify', 'validate', 'minify', 'indent', 'developer', 'lint'],
            aliases: ['json beautifier', 'json validator', 'json viewer', 'pretty print json', 'json minifier'],
            instructions: [
                'Paste your JSON into the left box.',
                'Choose how to indent it, or Minify to put it on one line.',
                'Fix any mistake that is pointed out.',
                'Copy the result, or download it as a .json file.',
            ],
            faqs: [
                [
                    'question' => 'Does my JSON get sent to a server?',
                    'answer' => 'No. It is checked and formatted in your browser, so it is safe to paste data you would not want to share.',
                ],
                [
                    'question' => 'Will large numbers be changed?',
                    'answer' => 'No. Numbers are kept exactly as you typed them. Many formatters round long IDs, and this one does not.',
                ],
                [
                    'question' => 'Can it read JSON with comments or trailing commas?',
                    'answer' => 'No. Neither is allowed in standard JSON, so they are reported as mistakes with their position.',
                ],
                [
                    'question' => 'Are my keys reordered?',
                    'answer' => 'No. Keys keep their original order, and repeated keys are kept too.',
                ],
            ],
            seoTitle: 'JSON Formatter: indent, minify and check JSON',
            seoDescription: 'Format, minify and validate JSON in your browser. Mistakes are shown with line and column. Long numbers and key order are kept exactly.',
        );
    }
}
