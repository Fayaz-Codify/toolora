<?php

namespace Tests\Feature\Tools;

use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Models\Tool;
use Database\Seeders\ToolCatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ToolPagesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(ToolCatalogSeeder::class);
    }

    public function test_the_homepage_shows_the_catalogue(): void
    {
        $this->get('/')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('home')
            ->where('showcase.slug', 'password-generator')
            ->has('popularTools', 8)
            ->has('featuredTools', 2)
            ->has('recentTools', 5)
            ->has('categories', 9)
            ->has('faqs')
            ->where('seo.canonical', route('home'))
        );
    }

    public function test_the_homepage_works_before_any_tool_exists(): void
    {
        Tool::query()->forceDelete();

        $this->get('/')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->where('showcase', null)
            ->has('popularTools', 0)
            ->has('categories', 0)
        );
    }

    public function test_a_working_tool_can_be_used_without_an_account(): void
    {
        $this->get('/tools/image-compressor')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('tools/show')
            ->where('tool.available', true)
            ->where('tool.workspace', 'image-compressor')
            ->where('tool.processingType', 'browser')
            ->where('tool.input.maxFiles', 20)
            ->where('category.slug', 'image-tools')
            ->has('relatedTools', 4)
            ->where('seo.indexable', true)
            ->has('seo.structuredData', 3)
        );
    }

    public function test_an_unfinished_tool_is_never_presented_as_usable(): void
    {
        $this->get('/tools/merge-pdf')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->where('tool.available', false)
            ->where('tool.workspace', null)
            ->where('seo.indexable', false)
        );
    }

    public function test_switched_off_and_unknown_tools_have_no_page(): void
    {
        Tool::firstWhere('slug', 'word-counter')->update(['is_active' => false]);
        Tool::factory()->create(['slug' => 'not-in-the-code']);

        $this->get('/tools/word-counter')->assertNotFound();
        $this->get('/tools/not-in-the-code')->assertNotFound();
        $this->get('/tools/nothing-here')->assertNotFound();
    }

    public function test_switching_off_a_category_hides_its_tools(): void
    {
        Category::firstWhere('key', 'image')->update(['is_active' => false]);

        $this->get('/categories/image-tools')->assertNotFound();
        $this->get('/tools/image-compressor')->assertNotFound();
        $this->get('/tools')->assertInertia(fn (Assert $page) => $page->has('categories', 8));
    }

    public function test_the_list_groups_tools_by_category(): void
    {
        $this->get('/tools')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('tools/index')
            ->where('results', null)
            ->has('categories', 9)
            ->where('categories.0.slug', 'image-tools')
            ->has('categories.0.tools', 5)
        );
    }

    public function test_a_category_lists_working_tools_first(): void
    {
        $this->get('/categories/generators')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('categories/show')
            ->where('category.tools.0.slug', 'password-generator')
            ->where('category.tools.1.slug', 'qr-code-generator')
            ->has('otherCategories', 8)
            ->where('seo.indexable', true)
        );
    }

    public function test_a_category_without_working_tools_stays_out_of_search_engines(): void
    {
        $this->get('/categories/pdf-tools')->assertOk()
            ->assertInertia(fn (Assert $page) => $page->where('seo.indexable', false));
    }

    public function test_a_category_without_any_tools_has_no_page(): void
    {
        $this->get('/categories/productivity-tools')->assertNotFound();
    }

    public function test_pricing_and_blog_open(): void
    {
        $this->get('/pricing')->assertOk()->assertInertia(fn (Assert $page) => $page->component('pricing'));
        $this->get('/blog')->assertOk()->assertInertia(fn (Assert $page) => $page->component('blog'));
    }
}
