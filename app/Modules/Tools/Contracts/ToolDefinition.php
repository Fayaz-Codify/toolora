<?php

namespace App\Modules\Tools\Contracts;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Tools\Data\InputSpec;
use App\Modules\Tools\Data\OutputSpec;
use App\Modules\Tools\Data\ToolContent;
use App\Modules\Tools\Enums\ProcessingEngine;
use App\Modules\Tools\Enums\ProcessingType;
use App\Modules\Tools\Enums\ToolTier;

/**
 * Describes one tool to the platform.
 *
 * A definition owns everything that is a fact about the code: what the tool
 * accepts, what it returns, which engine runs it and whether that work has
 * been built. Names, copy and ordering live in the `tools` table.
 */
abstract class ToolDefinition
{
    /**
     * Permanent identifier, for example "image.compressor". Never change it
     * after release: the database row is matched on this value.
     */
    abstract public function key(): string;

    abstract public function category(): CategoryKey;

    abstract public function engine(): ProcessingEngine;

    abstract public function input(): InputSpec;

    abstract public function output(): OutputSpec;

    abstract public function content(): ToolContent;

    public function tier(): ToolTier
    {
        return ToolTier::Free;
    }

    /**
     * Free uses per day, or null when the tool is not metered.
     */
    public function dailyLimit(): ?int
    {
        return null;
    }

    /**
     * Folder name of the React workspace in resources/js/tools, or null while
     * the interface has not been built.
     */
    public function workspace(): ?string
    {
        return null;
    }

    /**
     * Processor for server and AI tools, or null while it has not been built.
     *
     * @return class-string<ToolProcessor>|null
     */
    public function processor(): ?string
    {
        return null;
    }

    final public function processingType(): ProcessingType
    {
        return $this->engine()->processingType();
    }

    /**
     * Whether the tool can really do its job. Everything that offers a tool as
     * usable goes through this check, so an unfinished tool can't be switched
     * on from the database or the admin panel.
     */
    final public function isImplemented(): bool
    {
        if ($this->workspace() === null) {
            return false;
        }

        return $this->processingType() === ProcessingType::Browser
            || $this->processor() !== null;
    }
}
