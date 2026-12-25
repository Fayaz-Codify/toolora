<?php

namespace Tests\Feature\Tools;

use App\Modules\Tools\Models\Tool;
use App\Modules\Tools\Services\ToolSearch;
use Database\Seeders\ToolCatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ToolSearchTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(ToolCatalogSeeder::class);
    }

    /**
     * @return array<string, array{string, string}>
     */
    public static function queries(): array
    {
        return [
            'name' => ['Image Compressor', 'image.compressor'],
            'part of a name' => ['json', 'developer.json-formatter'],
            'keyword' => ['beautify', 'developer.json-formatter'],
            'alternative name' => ['json validator', 'developer.json-formatter'],
            'filler words' => ['how to merge my pdf online', 'pdf.merge'],
            'typing mistake' => ['pasword', 'generator.password'],
            'unfinished word' => ['percen', 'calculator.percentage'],
            'punctuation' => ['  JPG -> PNG!! ', 'image.jpg-to-png'],
        ];
    }

    #[DataProvider('queries')]
    public function test_it_finds_the_right_tool_first(string $query, string $expected): void
    {
        $this->assertSame($expected, app(ToolSearch::class)->search($query)->first()?->key);
    }

    public function test_every_popular_search_leads_somewhere(): void
    {
        foreach (config()->array('tools.popular_searches') as $query) {
            $this->assertNotEmpty(app(ToolSearch::class)->search($query), "[{$query}] finds nothing.");
        }
    }

    public function test_a_category_name_finds_its_tools(): void
    {
        $keys = app(ToolSearch::class)->search('pdf')->pluck('key');

        foreach (['pdf.merge', 'pdf.split', 'pdf.compress', 'pdf.jpg-to-pdf'] as $key) {
            $this->assertContains($key, $keys);
        }
    }

    public function test_every_word_has_to_match(): void
    {
        $this->assertCount(0, app(ToolSearch::class)->search('pdf calculator'));
        $this->assertCount(0, app(ToolSearch::class)->search('zzzzqq'));
    }

    public function test_switched_off_tools_are_not_found(): void
    {
        Tool::firstWhere('key', 'text.word-counter')->update(['is_active' => false]);

        $this->assertNotContains('text.word-counter', app(ToolSearch::class)->search('word counter')->pluck('key'));
    }

    public function test_suggestions_are_limited_and_say_which_tools_work(): void
    {
        $this->getJson('/search/suggestions?q=image')->assertOk()
            ->assertJsonCount(6, 'tools')
            ->assertJsonPath('tools.0.slug', 'image-compressor')
            ->assertJsonPath('tools.0.available', true)
            ->assertJsonPath('tools.1.available', false);
    }

    public function test_an_empty_search_suggests_nothing(): void
    {
        $this->getJson('/search/suggestions')->assertOk()->assertJsonCount(0, 'tools');
    }

    public function test_an_overlong_search_is_refused(): void
    {
        $this->getJson('/search/suggestions?q='.str_repeat('a', 101))->assertUnprocessable();
    }

    public function test_the_results_page_stays_out_of_search_engines(): void
    {
        $this->get('/tools?q=json')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->where('search', 'json')
            ->where('results.0.slug', 'json-formatter')
            ->where('seo.indexable', false)
            ->where('seo.canonical', route('tools.index'))
        );
    }
}
