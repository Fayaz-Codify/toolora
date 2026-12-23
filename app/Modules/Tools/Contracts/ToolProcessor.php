<?php

namespace App\Modules\Tools\Contracts;

use App\Modules\Tools\Data\ProcessingRequest;
use App\Modules\Tools\Data\ProcessingResult;

/**
 * Common contract for tools that run on the server or through an AI provider.
 *
 * Processors receive validated input and must not touch HTTP, sessions or the
 * database. A failure is reported by throwing, so the job that runs the
 * processor can record it.
 */
interface ToolProcessor
{
    public function process(ProcessingRequest $request): ProcessingResult;
}
