<?php

namespace App\Modules\Tools\Actions;

use App\Modules\Categories\Enums\CategoryKey;
use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Data\SyncReport;
use App\Modules\Tools\Models\Tool;
use App\Modules\Tools\Services\ToolRegistry;
use Illuminate\Support\Facades\DB;

/**
 * Brings the categories and tools tables in line with the code.
 *
 * It only adds what is missing. Rows that already exist keep their edited
 * names, copy, order and status, and deleted rows stay deleted, so it is safe
 * to run on every deployment.
 */
class SyncToolCatalog
{
    public function __construct(private readonly ToolRegistry $registry) {}

    public function handle(): SyncReport
    {
        return DB::transaction(function (): SyncReport {
            $categoryIds = $this->syncCategories();
            $created = [];
            $released = [];
            $position = 0;

            $existing = Tool::withTrashed()->get()->keyBy('key');

            foreach ($this->registry->all() as $key => $definition) {
                $position += 10;
                $tool = $existing->get($key);

                if ($tool === null) {
                    $tool = $this->createTool($definition, $categoryIds[$definition->category()->value], $position);
                    $created[] = $key;
                }

                if ($tool->released_at === null && $definition->isImplemented()) {
                    $tool->update(['released_at' => now()]);
                    $released[] = $key;
                }
            }

            $orphaned = array_values(array_diff($existing->pluck('key')->all(), $this->registry->keys()));

            return new SyncReport($created, $released, $orphaned);
        });
    }

    /**
     * @return array<string, int> Category key => id
     */
    private function syncCategories(): array
    {
        $ids = Category::withTrashed()->pluck('id', 'key')->all();

        foreach (CategoryKey::cases() as $category) {
            $ids[$category->value] ??= Category::create([
                'key' => $category->value,
                ...$category->defaults(),
            ])->id;
        }

        return $ids;
    }

    private function createTool(ToolDefinition $definition, int $categoryId, int $position): Tool
    {
        return Tool::create([
            'key' => $definition->key(),
            'category_id' => $categoryId,
            ...$definition->content()->toAttributes(),
            'tier' => $definition->tier(),
            'sort_order' => $position,
            'is_active' => true,
            'is_popular' => in_array($definition->key(), config()->array('tools.popular'), true),
            'is_featured' => in_array($definition->key(), config()->array('tools.featured'), true),
        ]);
    }
}
