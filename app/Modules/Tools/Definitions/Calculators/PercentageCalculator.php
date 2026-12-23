<?php

namespace App\Modules\Tools\Definitions\Calculators;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class PercentageCalculator extends ToolDefinition
{
    public function key(): string
    {
        return 'calculator.percentage';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Calculators;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::BrowserScript;
    }

    public function input(): InputSpec
    {
        return InputSpec::fields();
    }

    public function output(): OutputSpec
    {
        return OutputSpec::values();
    }

    public function workspace(): string
    {
        return 'percentage-calculator';
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Percentage Calculator',
            slug: 'percentage-calculator',
            summary: 'Work out percentages, shares and changes.',
            description: 'Three common percentage questions, answered as you type: a percentage of a number, one number as a share of another, and the change between two numbers.',
            icon: 'percent',
            keywords: ['percentage', 'percent', 'calculator', 'increase', 'decrease', 'change', 'share', 'math'],
            aliases: ['percent calculator', 'percentage increase calculator', 'percentage change', 'calculate percentage'],
            instructions: [
                'Find the question that matches yours.',
                'Fill in both numbers. The answer appears straight away.',
                'Choose the copy button to take the answer with you.',
            ],
            faqs: [
                [
                    'question' => 'How do I calculate a percentage of a number?',
                    'answer' => 'Multiply the number by the percentage and divide by 100. For example, 15% of 80 is 80 × 15 ÷ 100 = 12.',
                ],
                [
                    'question' => 'How is percentage change calculated?',
                    'answer' => 'Subtract the old number from the new one, divide by the old number and multiply by 100. Going from 40 to 50 is a 25% increase.',
                ],
                [
                    'question' => 'Why is there no answer when the first number is zero?',
                    'answer' => 'A change from zero can\'t be written as a percentage, because it would mean dividing by zero.',
                ],
                [
                    'question' => 'How are answers rounded?',
                    'answer' => 'They are shown with up to four decimal places.',
                ],
            ],
            seoTitle: 'Percentage Calculator: percent of, share and change',
            seoDescription: 'Work out a percentage of a number, what percent one number is of another, or the percentage change between two numbers. Answers as you type.',
        );
    }
}
