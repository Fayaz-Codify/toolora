<?php

use App\Modules\Tools\Definitions\Ai\AiBackgroundRemover;
use App\Modules\Tools\Definitions\Calculators\PercentageCalculator;
use App\Modules\Tools\Definitions\Developer\Base64Converter;
use App\Modules\Tools\Definitions\Developer\JsonFormatter;
use App\Modules\Tools\Definitions\Developer\UuidGenerator;
use App\Modules\Tools\Definitions\Generators\PasswordGenerator;
use App\Modules\Tools\Definitions\Generators\QrCodeGenerator;
use App\Modules\Tools\Definitions\Image\ImageCompressor;
use App\Modules\Tools\Definitions\Image\ImageResizer;
use App\Modules\Tools\Definitions\Image\JpgToPng;
use App\Modules\Tools\Definitions\Image\PngToJpg;
use App\Modules\Tools\Definitions\Image\WebpConverter;
use App\Modules\Tools\Definitions\Media\AudioCutter;
use App\Modules\Tools\Definitions\Media\VideoToMp3;
use App\Modules\Tools\Definitions\Pdf\CompressPdf;
use App\Modules\Tools\Definitions\Pdf\JpgToPdf;
use App\Modules\Tools\Definitions\Pdf\MergePdf;
use App\Modules\Tools\Definitions\Pdf\SplitPdf;
use App\Modules\Tools\Definitions\Text\CaseConverter;
use App\Modules\Tools\Definitions\Text\WordCounter;

return [

    /*
    |--------------------------------------------------------------------------
    | Registered Tools
    |--------------------------------------------------------------------------
    |
    | Every tool the platform knows about. To add one, create a definition in
    | app/Modules/Tools/Definitions, list it here and run "php artisan
    | tools:sync". See docs/adding-a-tool.md for the full steps.
    |
    */

    'definitions' => [
        ImageCompressor::class,
        ImageResizer::class,
        JpgToPng::class,
        PngToJpg::class,
        WebpConverter::class,
        MergePdf::class,
        SplitPdf::class,
        CompressPdf::class,
        JpgToPdf::class,
        VideoToMp3::class,
        AudioCutter::class,
        WordCounter::class,
        CaseConverter::class,
        JsonFormatter::class,
        Base64Converter::class,
        UuidGenerator::class,
        PercentageCalculator::class,
        QrCodeGenerator::class,
        PasswordGenerator::class,
        AiBackgroundRemover::class,
    ],

    /*
    |--------------------------------------------------------------------------
    | Homepage Selections
    |--------------------------------------------------------------------------
    |
    | Tool keys that start out as popular or featured. They are written to the
    | database when a tool is first synced and can be changed there later.
    |
    */

    'popular' => [
        'image.compressor',
        'developer.json-formatter',
        'generator.password',
        'text.word-counter',
        'calculator.percentage',
        'pdf.merge',
        'image.jpg-to-png',
        'generator.qr-code',
    ],

    'featured' => [
        'developer.json-formatter',
        'image.compressor',
    ],

    /*
    |--------------------------------------------------------------------------
    | Popular Searches
    |--------------------------------------------------------------------------
    |
    | Shown under the search box before anything is typed. This list is chosen
    | by hand until search analytics exist.
    |
    */

    'popular_searches' => [
        'compress image',
        'format json',
        'strong password',
        'word count',
        'merge pdf',
    ],

];
