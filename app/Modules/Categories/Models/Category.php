<?php

namespace App\Modules\Categories\Models;

use App\Modules\Tools\Models\Tool;
use Database\Factories\CategoryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Attributes\UseFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * @property int $id
 * @property string $key
 * @property string $name
 * @property string $short_name
 * @property string $slug
 * @property string $description
 * @property string $icon
 * @property string|null $seo_title
 * @property string|null $seo_description
 * @property int $sort_order
 * @property bool $is_active
 */
#[Fillable(['key', 'name', 'short_name', 'slug', 'description', 'icon', 'seo_title', 'seo_description', 'sort_order', 'is_active'])]
#[UseFactory(CategoryFactory::class)]
class Category extends Model
{
    /** @use HasFactory<CategoryFactory> */
    use HasFactory, SoftDeletes;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    /**
     * @return HasMany<Tool, $this>
     */
    public function tools(): HasMany
    {
        return $this->hasMany(Tool::class);
    }

    /**
     * Active categories with at least one listed tool. Empty categories stay
     * out of navigation and have no public page.
     *
     * @param  Builder<$this>  $query
     */
    #[Scope]
    protected function listed(Builder $query): void
    {
        $query
            ->where('is_active', true)
            ->whereHas('tools', fn (Builder $tools) => $tools->listed())
            ->orderBy('sort_order')
            ->orderBy('name');
    }
}
