<?php

namespace App\Modules\Tools\Http\Resources;

use Illuminate\Http\Request;

/**
 * Everything the tool page needs.
 */
class ToolResource extends ToolCardResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $definition = $this->definition();

        return [
            ...parent::toArray($request),
            'description' => $this->description,
            'instructions' => $this->instructions,
            'faqs' => $this->faqs,
            'tier' => $this->tier->value,
            'processingType' => $definition->processingType()->value,
            'workspace' => $this->isAvailable() ? $definition->workspace() : null,
            'input' => $definition->input()->toArray(),
            'output' => $definition->output()->toArray(),
        ];
    }
}
