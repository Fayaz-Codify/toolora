<?php

namespace Tests\Feature\Tools;

use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Models\Tool;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SyncToolCatalogTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_adds_the_ten_categories_and_the_first_twenty_tools(): void
    {
        $this->artisan('tools:sync')->expectsOutputToContain('20 added, 5 newly available.')->assertSuccessful();

        $this->assertSame(10, Category::count());
        $this->assertSame(20, Tool::count());
    }

    public function test_running_it_again_changes_nothing(): void
    {
        $this->artisan('tools:sync');
        $before = Tool::orderBy('id')->get()->toArray();

        $this->travel(1)->day();
        $this->artisan('tools:sync')->expectsOutputToContain('0 added, 0 newly available.');

        $this->assertSame($before, Tool::orderBy('id')->get()->toArray());
    }

    public function test_it_keeps_edits_made_in_the_database(): void
    {
        $this->artisan('tools:sync');
        Tool::firstWhere('key', 'text.word-counter')->update([
            'name' => 'Count My Words', 'slug' => 'count-my-words', 'is_active' => false,
        ]);

        $this->artisan('tools:sync');

        $this->assertDatabaseHas('tools', [
            'key' => 'text.word-counter', 'name' => 'Count My Words', 'slug' => 'count-my-words', 'is_active' => false,
        ]);
    }

    public function test_it_does_not_bring_back_deleted_tools(): void
    {
        $this->artisan('tools:sync');
        Tool::firstWhere('key', 'text.word-counter')->delete();

        $this->artisan('tools:sync')->expectsOutputToContain('0 added');

        $this->assertNull(Tool::firstWhere('key', 'text.word-counter'));
    }

    public function test_only_working_tools_get_a_release_date(): void
    {
        $this->artisan('tools:sync');

        $this->assertEqualsCanonicalizing(
            ['image.compressor', 'text.word-counter', 'developer.json-formatter', 'calculator.percentage', 'generator.password'],
            Tool::whereNotNull('released_at')->pluck('key')->all(),
        );
    }

    public function test_it_reports_tools_that_are_no_longer_in_the_code(): void
    {
        Tool::factory()->create(['key' => 'text.retired']);

        $this->artisan('tools:sync')->expectsOutputToContain('[text.retired] is in the database but no longer registered');
    }
}
