<?php

namespace App\Modules\Categories\Http\Resources;

use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Http\Resources\ToolCardResource;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Category
 */
class CategoryResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'key' => $this->key,
            'name' => $this->name,
            'shortName' => $this->short_name,
            'slug' => $this->slug,
            'description' => $this->description,
            'icon' => $this->icon,
            'tools' => $this->whenLoaded('tools', fn (): array => ToolCardResource::collection($this->tools)->resolve($request)),
        ];
    }
}
