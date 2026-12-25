<?php

namespace App\Modules\Tools\Services;

use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Models\Tool;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Read queries behind the public pages.
 */
class ToolCatalog
{
    /**
     * Every tool that works, in catalogue order.
     *
     * @return Collection<int, Tool>
     */
    public function available(): Collection
    {
        return Tool::query()->available()->with('category')->orderBy('sort_order')->get();
    }

    /**
     * @return Collection<int, Tool>
     */
    public function popular(int $limit = 8): Collection
    {
        return $this->availableFirst(
            Tool::query()->listed()->where('is_popular', true)->with('category')->orderBy('sort_order')->get(),
        )->take($limit);
    }

    /**
     * @return Collection<int, Tool>
     */
    public function featured(int $limit = 2): Collection
    {
        return Tool::query()->available()->where('is_featured', true)
            ->with('category')->orderBy('sort_order')->limit($limit)->get();
    }

    /**
     * @return Collection<int, Tool>
     */
    public function recentlyAdded(int $limit = 5): Collection
    {
        return Tool::query()->available()->whereNotNull('released_at')
            ->with('category')->orderByDesc('released_at')->orderBy('sort_order')->limit($limit)->get();
    }

    /**
     * Listed categories, each with its listed tools.
     *
     * @return Collection<int, Category>
     */
    public function categories(): Collection
    {
        return Category::query()->listed()
            ->with(['tools' => fn (HasMany $tools) => $tools->listed()->orderBy('sort_order')])
            ->get()
            ->each(function (Category $category): void {
                $category->setRelation('tools', $this->availableFirst($category->tools)->each(
                    fn (Tool $tool) => $tool->setRelation('category', $category->withoutRelations()),
                ));
            });
    }

    /**
     * Tools from the same category, topped up with working tools from others.
     *
     * @return Collection<int, Tool>
     */
    public function relatedTo(Tool $tool, int $limit = 4): Collection
    {
        $siblings = $this->availableFirst(
            Tool::query()->listed()->where('category_id', $tool->category_id)->whereKeyNot($tool->id)
                ->with('category')->orderBy('sort_order')->get(),
        )->take($limit);

        if ($siblings->count() === $limit) {
            return $siblings;
        }

        return $siblings->concat(
            Tool::query()->available()->where('category_id', '!=', $tool->category_id)
                ->with('category')->orderBy('sort_order')->limit($limit - $siblings->count())->get(),
        );
    }

    /**
     * @param  Collection<int, Tool>  $tools
     * @return Collection<int, Tool>
     */
    private function availableFirst(Collection $tools): Collection
    {
        return $tools->sortByDesc(fn (Tool $tool): bool => $tool->isAvailable())->values();
    }
}
