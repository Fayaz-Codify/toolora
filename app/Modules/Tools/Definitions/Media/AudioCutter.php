<?php

namespace App\Modules\Tools\Definitions\Media;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class AudioCutter extends ToolDefinition
{
    public function key(): string
    {
        return 'audio.cutter';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Audio;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::Ffmpeg;
    }

    public function input(): InputSpec
    {
        return InputSpec::files([
            'audio/mpeg' => ['mp3'],
            'audio/wav' => ['wav'],
            'audio/mp4' => ['m4a'],
            'audio/ogg' => ['ogg'],
        ], maxFiles: 1, maxFileSizeMb: 100);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['mp3', 'wav']);
    }

    public function dailyLimit(): int
    {
        return 10;
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Audio Cutter',
            slug: 'audio-cutter',
            summary: 'Trim a recording to the part you need.',
            description: 'Choose where a sound file starts and ends, then save only that part.',
            icon: 'audio-lines',
            keywords: ['audio', 'cut', 'trim', 'mp3', 'sound', 'clip', 'ringtone'],
            aliases: ['mp3 cutter', 'audio trimmer', 'trim audio', 'ringtone maker'],
        );
    }
}
