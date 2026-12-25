<?php

namespace App\Modules\Tools\Services;

use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Exceptions\InvalidToolRegistration;

/**
 * Every tool the code knows about, indexed by key.
 */
class ToolRegistry
{
    /** @var array<string, ToolDefinition> */
    private array $definitions = [];

    /** @var array<string, true> */
    private array $slugs = [];

    /**
     * @param  iterable<ToolDefinition>  $definitions
     */
    public function __construct(iterable $definitions = [])
    {
        foreach ($definitions as $definition) {
            $this->register($definition);
        }
    }

    public function register(ToolDefinition $definition): void
    {
        $key = $definition->key();
        $slug = $definition->content()->slug;

        if (isset($this->definitions[$key])) {
            throw InvalidToolRegistration::duplicateKey($key);
        }

        if (isset($this->slugs[$slug])) {
            throw InvalidToolRegistration::duplicateSlug($slug);
        }

        $this->definitions[$key] = $definition;
        $this->slugs[$slug] = true;
    }

    /**
     * @return array<string, ToolDefinition>
     */
    public function all(): array
    {
        return $this->definitions;
    }

    public function find(string $key): ?ToolDefinition
    {
        return $this->definitions[$key] ?? null;
    }

    public function get(string $key): ToolDefinition
    {
        return $this->find($key) ?? throw InvalidToolRegistration::unknownKey($key);
    }

    /**
     * @return list<string>
     */
    public function keys(): array
    {
        return array_keys($this->definitions);
    }

    /**
     * Keys of the tools that have working processing code.
     *
     * @return list<string>
     */
    public function implementedKeys(): array
    {
        return array_keys(array_filter(
            $this->definitions,
            fn (ToolDefinition $definition): bool => $definition->isImplemented(),
        ));
    }
}
