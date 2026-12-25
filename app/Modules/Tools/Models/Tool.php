<?php

namespace App\Modules\Tools\Models;

use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Enums\ToolTier;
use App\Modules\Tools\Services\ToolRegistry;
use Carbon\CarbonImmutable;
use Database\Factories\ToolFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Attributes\UseFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * The editable, public side of a tool. What the tool does and whether it has
 * been built comes from its ToolDefinition.
 *
 * @property int $id
 * @property string $key
 * @property int $category_id
 * @property string $name
 * @property string $slug
 * @property string $summary
 * @property string $description
 * @property string $icon
 * @property list<string> $keywords
 * @property list<string> $aliases
 * @property list<string> $instructions
 * @property list<array{question: string, answer: string}> $faqs
 * @property ToolTier $tier
 * @property string|null $seo_title
 * @property string|null $seo_description
 * @property int $sort_order
 * @property bool $is_active
 * @property bool $is_popular
 * @property bool $is_featured
 * @property CarbonImmutable|null $released_at
 * @property-read Category $category
 */
#[Fillable([
    'key', 'category_id', 'name', 'slug', 'summary', 'description', 'icon', 'keywords', 'aliases',
    'instructions', 'faqs', 'tier', 'seo_title', 'seo_description', 'sort_order', 'is_active',
    'is_popular', 'is_featured', 'released_at',
])]
#[UseFactory(ToolFactory::class)]
class Tool extends Model
{
    /** @use HasFactory<ToolFactory> */
    use HasFactory, SoftDeletes;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'keywords' => 'array',
            'aliases' => 'array',
            'instructions' => 'array',
            'faqs' => 'array',
            'tier' => ToolTier::class,
            'sort_order' => 'integer',
            'is_active' => 'boolean',
            'is_popular' => 'boolean',
            'is_featured' => 'boolean',
            'released_at' => 'immutable_datetime',
        ];
    }

    /**
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function definition(): ToolDefinition
    {
        return app(ToolRegistry::class)->get($this->key);
    }

    /**
     * Whether visitors can use the tool right now.
     */
    public function isAvailable(): bool
    {
        return $this->is_active && $this->definition()->isImplemented();
    }

    /**
     * Tools with a public page: switched on, in an active category, and still
     * known to the code. This includes tools that are being built.
     *
     * @param  Builder<$this>  $query
     */
    #[Scope]
    protected function listed(Builder $query): void
    {
        $query
            ->where('is_active', true)
            ->whereIn('key', app(ToolRegistry::class)->keys())
            ->whereHas('category', fn (Builder $category) => $category->where('is_active', true));
    }

    /**
     * Listed tools that work.
     *
     * @param  Builder<$this>  $query
     */
    #[Scope]
    protected function available(Builder $query): void
    {
        $query
            ->listed()
            ->whereIn('key', app(ToolRegistry::class)->implementedKeys());
    }
}
