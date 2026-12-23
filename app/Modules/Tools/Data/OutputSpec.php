<?php

namespace App\Modules\Tools\Data;

use App\Modules\Tools\Enums\OutputKind;

/**
 * What a tool produces.
 */
final readonly class OutputSpec
{
    /**
     * @param  list<string>  $extensions
     */
    private function __construct(
        public OutputKind $kind,
        public array $extensions = [],
    ) {}

    /**
     * @param  list<string>  $extensions
     */
    public static function files(array $extensions): self
    {
        return new self(OutputKind::Files, $extensions);
    }

    public static function text(): self
    {
        return new self(OutputKind::Text);
    }

    public static function values(): self
    {
        return new self(OutputKind::Values);
    }

    /**
     * @return array{kind: string, extensions: list<string>}
     */
    public function toArray(): array
    {
        return [
            'kind' => $this->kind->value,
            'extensions' => $this->extensions,
        ];
    }
}
