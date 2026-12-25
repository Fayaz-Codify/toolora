<?php

namespace App\Modules\Tools\Http\Resources;

use App\Modules\Tools\Models\Tool;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * The short form of a tool used in lists and search suggestions.
 *
 * @mixin Tool
 */
class ToolCardResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'name' => $this->name,
            'slug' => $this->slug,
            'summary' => $this->summary,
            'icon' => $this->icon,
            'category' => $this->category->short_name,
            'available' => $this->isAvailable(),
            'releasedAt' => $this->released_at?->toDateString(),
        ];
    }
}
