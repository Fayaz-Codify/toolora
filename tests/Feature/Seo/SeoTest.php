<?php

namespace Tests\Feature\Seo;

use App\Modules\Tools\Models\Tool;
use Database\Seeders\ToolCatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * SSR is off in tests, so the tags checked here are the ones Blade prints.
 */
class SeoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(ToolCatalogSeeder::class);
    }

    public function test_the_sitemap_lists_only_pages_with_something_to_offer(): void
    {
        $response = $this->get('/sitemap.xml')->assertOk()->assertHeader('Content-Type', 'application/xml');
        $xml = simplexml_load_string($response->getContent());

        $this->assertNotFalse($xml);
        $response->assertSee('<loc>'.route('home').'</loc>', false)
            ->assertSee('<loc>'.route('tools.show', 'image-compressor').'</loc>', false)
            ->assertSee('<loc>'.route('categories.show', 'image-tools').'</loc>', false)
            ->assertDontSee('merge-pdf')
            ->assertDontSee('pdf-tools')
            ->assertDontSee('/pricing')
            ->assertDontSee('/blog');
        $this->assertCount(12, $xml->url);
    }

    public function test_robots_txt_points_to_the_sitemap(): void
    {
        $this->get('/robots.txt')->assertOk()
            ->assertHeader('Content-Type', 'text/plain; charset=UTF-8')
            ->assertSee('Sitemap: '.route('sitemap'));
    }

    public function test_a_tool_page_is_described_to_search_engines_and_link_previews(): void
    {
        $url = route('tools.show', 'json-formatter');

        $this->get($url)
            ->assertSee('rel="canonical" href="'.$url.'"', false)
            ->assertSee('property="og:title"', false)
            ->assertSee('name="twitter:card"', false)
            ->assertSee('"@type":"BreadcrumbList"', false)
            ->assertSee('"@type":"WebApplication"', false)
            ->assertSee('"@type":"FAQPage"', false)
            ->assertDontSee('noindex', false);
    }

    public function test_an_unfinished_tool_asks_not_to_be_indexed(): void
    {
        $this->get('/tools/merge-pdf')
            ->assertSee('noindex', false)
            ->assertDontSee('"@type":"WebApplication"', false);
    }

    public function test_edited_text_cannot_break_out_of_the_structured_data(): void
    {
        Tool::firstWhere('slug', 'json-formatter')->update([
            'summary' => '</script><script>alert(1)</script>',
            'seo_description' => '"><script>alert(2)</script>',
        ]);

        $this->get('/tools/json-formatter')
            ->assertDontSee('<script>alert(1)', false)
            ->assertDontSee('<script>alert(2)', false);
    }
}
