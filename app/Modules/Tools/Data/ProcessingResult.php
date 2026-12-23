<?php

namespace App\Modules\Tools\Data;

/**
 * What a processor produced.
 */
final readonly class ProcessingResult
{
    /**
     * @param  list<string>  $outputPaths  Absolute paths inside the request's working directory
     * @param  array<string, mixed>  $details  Extra values to show with the result
     */
    public function __construct(
        public array $outputPaths,
        public array $details = [],
    ) {}
}
