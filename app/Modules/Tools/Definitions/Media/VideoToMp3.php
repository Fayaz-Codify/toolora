<?php

namespace App\Modules\Tools\Definitions\Media;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;

class VideoToMp3 extends ToolDefinition
{
    public function key(): string
    {
        return 'video.to-mp3';
    }

    public function category(): CategoryKey
    {
        return CategoryKey::Video;
    }

    public function engine(): ProcessingEngine
    {
        return ProcessingEngine::Ffmpeg;
    }

    public function input(): InputSpec
    {
        return InputSpec::files([
            'video/mp4' => ['mp4'],
            'video/quicktime' => ['mov'],
            'video/webm' => ['webm'],
            'video/x-matroska' => ['mkv'],
        ], maxFiles: 1, maxFileSizeMb: 500);
    }

    public function output(): OutputSpec
    {
        return OutputSpec::files(['mp3']);
    }

    public function dailyLimit(): int
    {
        return 5;
    }

    public function content(): ToolContent
    {
        return new ToolContent(
            name: 'Video to MP3',
            slug: 'video-to-mp3',
            summary: 'Save the sound of a video as an MP3.',
            description: 'Extract the audio track from an MP4, MOV, WebM or MKV video and save it as an MP3.',
            icon: 'file-video',
            keywords: ['video', 'mp3', 'audio', 'extract', 'mp4', 'sound', 'convert'],
            aliases: ['mp4 to mp3', 'extract audio from video', 'video to audio'],
        );
    }
}
