<?php

namespace App\Modules\Tools\Enums;

/**
 * Where a tool does its work. This decides what visitors are told about uploads.
 */
enum ProcessingType: string
{
    case Browser = 'browser';
    case Server = 'server';
    case ExternalAi = 'external_ai';
}
