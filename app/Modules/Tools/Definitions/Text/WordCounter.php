<?php

namespace App\Modules\Tools\Definitions\Text;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class WordCounter extends ToolDefinition
{
    public function key(): string
    {
        return 'text.word-counter';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Text;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserScript;
    }

    public function input(): InputSpec
    {
        return InputSpec::text(maxCharacters: 500000);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::values();
    }

    public function workspace(): string
    {
        return 'word-counter';
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Word Counter',
            slug: 'word-counter',
            summary: 'Count words, characters and reading time.',
            description: 'Type or paste your text and the counts update as you go. It also counts correctly in languages that are written without spaces, such as Chinese, Japanese and Thai.',
            icon: 'whole-word',
            keywords: ['word', 'count', 'character', 'letters', 'sentences', 'paragraphs', 'reading time', 'text'],
            aliases: ['character counter', 'letter counter', 'count words', 'essay word count'],
            instructions: [
                'Type in the box, or paste your text.',
                'Read the counts beside it. They update with every change.',
                'Choose Clear to start again.',
            ],
            faqs: [
                [
                    'question' => 'Is my text stored or sent anywhere?',
                    'answer' => 'No. Counting happens in your browser, and the text is gone when you close the page.',
                ],
                [
                    'question' => 'How is reading time worked out?',
                    'answer' => 'It assumes 230 words per minute, a common average for reading silently in English. Your own pace may differ.',
                ],
                [
                    'question' => 'How are emoji counted?',
                    'answer' => 'Each emoji counts as one character, even when it is stored as several.',
                ],
                [
                    'question' => 'What counts as a paragraph?',
                    'answer' => 'Any block of text separated by a blank line. A single line break does not start a new paragraph.',
                ],
            ],
            seoTitle: 'Word Counter: words, characters and reading time',
            seoDescription: 'Count words, characters, sentences and paragraphs as you type, and see the reading time. Works in many languages. Your text stays on your device.',
        );
    }
}
