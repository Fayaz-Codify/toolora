<?php

namespace App\Modules\Tools\Data;

use App\Modules\Tools\Enums\InputKind;

/**
 * What a tool accepts.
 *
 * The same object produces the server-side validation rules and the limits
 * shown in (and enforced by) the browser, so the two can never disagree.
 */
final readonly class InputSpec
{
    /**
     * @param  array<string, list<string>>  $formats  MIME type => file extensions
     */
    private function __construct(
        public InputKind $kind,
        public array $formats = [],
        public int $maxFiles = 0,
        public int $maxFileSizeMb = 0,
        public int $maxCharacters = 0,
    ) {}

    /**
     * @param  array<string, list<string>>  $formats  MIME type => file extensions
     */
    public static function files(array $formats, int $maxFiles, int $maxFileSizeMb): self
    {
        return new self(InputKind::Files, $formats, $maxFiles, $maxFileSizeMb);
    }

    public static function text(int $maxCharacters): self
    {
        return new self(InputKind::Text, maxCharacters: $maxCharacters);
    }

    public static function fields(): self
    {
        return new self(InputKind::Fields);
    }

    public static function none(): self
    {
        return new self(InputKind::None);
    }

    /**
     * @return list<string>
     */
    public function mimeTypes(): array
    {
        return array_keys($this->formats);
    }

    /**
     * @return list<string>
     */
    public function extensions(): array
    {
        return array_merge(...array_values($this->formats));
    }

    /**
     * Laravel validation rules for requests that submit this input to the server.
     *
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return match ($this->kind) {
            InputKind::Files => [
                'files' => ['required', 'array', 'min:1', 'max:'.$this->maxFiles],
                'files.*' => [
                    'required',
                    'file',
                    'min:1',
                    'max:'.($this->maxFileSizeMb * 1024),
                    'mimetypes:'.implode(',', $this->mimeTypes()),
                    'extensions:'.implode(',', $this->extensions()),
                ],
            ],
            InputKind::Text => [
                'text' => ['required', 'string', 'max:'.$this->maxCharacters],
            ],
            InputKind::Fields, InputKind::None => [],
        };
    }

    /**
     * @return array{kind: string, mimeTypes: list<string>, extensions: list<string>, maxFiles: int, maxFileSizeMb: int, maxCharacters: int}
     */
    public function toArray(): array
    {
        return [
            'kind' => $this->kind->value,
            'mimeTypes' => $this->mimeTypes(),
            'extensions' => $this->extensions(),
            'maxFiles' => $this->maxFiles,
            'maxFileSizeMb' => $this->maxFileSizeMb,
            'maxCharacters' => $this->maxCharacters,
        ];
    }
}
