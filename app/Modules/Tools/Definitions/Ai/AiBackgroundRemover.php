<?php

namespace App\Modules\Tools\Definitions\Ai;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class AiBackgroundRemover extends ToolDefinition
{
    public function key(): string
    {
        return 'ai.background-remover';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Ai;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::AiProvider;
    }

    public function input(): InputSpec
    {
        return InputSpec::files([
            'image/jpeg' => ['jpg', 'jpeg'],
            'image/png' => ['png'],
            'image/webp' => ['webp'],
        ], maxFiles: 1, maxFileSizeMb: 15);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['png']);
    }

    public function dailyLimit(): int
    {
        return 3;
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Background Remover',
            slug: 'background-remover',
            summary: 'Cut the subject out of a photo.',
            description: 'Remove the background from a picture of a person, product or object and save it as a transparent PNG.',
            icon: 'image-minus',
            keywords: ['background', 'remove', 'image', 'photo', 'transparent', 'cutout', 'ai'],
            aliases: ['remove background', 'bg remover', 'transparent background', 'ai background remover', 'photo cutout'],
        );
    }
}
