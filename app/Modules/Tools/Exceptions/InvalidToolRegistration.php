<?php

namespace App\Modules\Tools\Exceptions;

use LogicException;

class InvalidToolRegistration extends LogicException
{
    public static function duplicateKey(string $key): self
    {
        return new self("A tool with the key [{$key}] is already registered.");
    }

    public static function duplicateSlug(string $slug): self
    {
        return new self("A tool with the slug [{$slug}] is already registered.");
    }

    public static function unknownKey(string $key): self
    {
        return new self("No tool is registered with the key [{$key}].");
    }
}
