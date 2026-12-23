<?php

namespace App\Modules\Tools\Definitions\Generators;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class PasswordGenerator extends ToolDefinition
{
    public function key(): string
    {
        return 'generator.password';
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
        return InputSpec::fields();
    }

    public function output(): OutputSpec
    {
        return OutputSpec::text();
    }

    public function workspace(): string
    {
        return 'password-generator';
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Password Generator',
            slug: 'password-generator',
            summary: 'Create a strong, random password.',
            description: 'Choose the length and the kinds of characters, and get a password that is ready to copy. It uses the secure random number generator built into your browser.',
            icon: 'key-round',
            keywords: ['password', 'generator', 'random', 'secure', 'strong', 'security'],
            aliases: ['random password', 'strong password generator', 'create password', 'passcode generator'],
            instructions: [
                'Set the length. 16 characters or more is a good choice.',
                'Turn character types on or off to match the site\'s rules.',
                'Copy the password and save it in a password manager.',
            ],
            faqs: [
                [
                    'question' => 'Is the password sent or saved anywhere?',
                    'answer' => 'No. It is made on your device and is not stored. Once you close or refresh the page it can\'t be recovered.',
                ],
                [
                    'question' => 'How long should a password be?',
                    'answer' => 'Use at least 12 characters for everyday accounts, and 16 or more for email, banking and anything else that matters.',
                ],
                [
                    'question' => 'What does "Skip look-alikes" do?',
                    'answer' => 'It leaves out characters that are easy to confuse, such as the letter O and the number 0. That helps when you have to type the password by hand.',
                ],
                [
                    'question' => 'Is it really random?',
                    'answer' => 'Yes. It uses the cryptographic random number generator in your browser, which is made for security work.',
                ],
            ],
            seoTitle: 'Password Generator: strong, random passwords',
            seoDescription: 'Create a strong random password in your browser. Set the length and character types, then copy it. Nothing is sent or saved.',
        );
    }
}
