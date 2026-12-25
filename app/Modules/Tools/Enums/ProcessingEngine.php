<?php

namespace App\Modules\Tools\Enums;

/**
 * The technology that carries out a tool's work.
 */
enum ProcessingEngine: string
{
    case BrowserScript = 'browser_script';
    case BrowserCanvas = 'browser_canvas';
    case Qpdf = 'qpdf';
    case Ghostscript = 'ghostscript';
    case Ffmpeg = 'ffmpeg';
    case AiProvider = 'ai_provider';

    public function processingType(): ProcessingType
    {
        return match ($this) {
            self::BrowserScript, self::BrowserCanvas => ProcessingType::Browser,
            self::Qpdf, self::Ghostscript, self::Ffmpeg => ProcessingType::Server,
            self::AiProvider => ProcessingType::ExternalAi,
        };
    }
}
