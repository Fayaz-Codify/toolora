<?php

namespace Database\Factories;

use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Enums\ToolTier;
use App\Modules\Tools\Models\Tool;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Tool>
 */
class ToolFactory extends Factory
{
    protected $model = Tool::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = Str::title(implode(' ', (array) fake()->unique()->words(3)));

        return [
            'key' => 'test.'.Str::slug($name),
            'category_id' => Category::factory(),
            'name' => $name,
            'slug' => Str::slug($name),
            'summary' => fake()->sentence(),
            'description' => fake()->paragraph(),
            'icon' => 'wrench',
            'keywords' => [],
            'aliases' => [],
            'instructions' => [],
            'faqs' => [],
            'tier' => ToolTier::Free,
            'sort_order' => 0,
            'is_active' => true,
        ];
    }

    public function inactive(): static
    {
        return $this->state(['is_active' => false]);
    }
}
