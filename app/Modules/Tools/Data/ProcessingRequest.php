<?php

namespace App\Modules\Tools\Data;

/**
 * Validated work handed to a server-side or AI processor.
 */
final readonly class ProcessingRequest
{
    /**
     * @param  list<string>  $inputPaths  Absolute paths of private temporary files
     * @param  array<string, mixed>  $options  Validated tool options
     * @param  string  $workingDirectory  Private directory the processor may write to
     */
    public function __construct(
        public array $inputPaths,
        public array $options,
        public string $workingDirectory,
    ) {}
}
