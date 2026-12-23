<?php

namespace Tests\Feature\Tools;

use App\Modules\Tools\Services\ToolRegistry;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

/**
 * Rules every registered tool has to follow. A new tool is covered as soon as
 * it is listed in config/tools.php.
 */
class ToolDefinitionsTest extends TestCase
{
    public function test_every_tool_offered_to_visitors_has_its_interface(): void
    {
        foreach (app(ToolRegistry::class)->all() as $key => $definition) {
            if ($definition->workspace() !== null) {
                $this->assertFileExists(
                    resource_path("js/tools/{$definition->workspace()}/index.tsx"),
                    "[{$key}] names a workspace that doesn't exist.",
                );
            }
        }
    }

    public function test_every_interface_belongs_to_a_tool(): void
    {
        $workspaces = array_filter(array_map(
            fn ($definition) => $definition->workspace(),
            app(ToolRegistry::class)->all(),
        ));

        foreach (File::directories(resource_path('js/tools')) as $folder) {
            $this->assertContains(basename($folder), $workspaces);
        }
    }

    public function test_working_tools_explain_themselves(): void
    {
        $registry = app(ToolRegistry::class);

        foreach ($registry->implementedKeys() as $key) {
            $content = $registry->get($key)->content();

            $this->assertNotEmpty($content->instructions, "[{$key}] has no instructions.");
            $this->assertNotEmpty($content->faqs, "[{$key}] has no questions and answers.");
        }
    }

    public function test_no_two_tools_share_their_search_result_title_or_description(): void
    {
        $contents = array_map(
            fn ($definition) => $definition->content(),
            array_values(app(ToolRegistry::class)->all()),
        );
        $titles = array_map(fn ($content) => $content->seoTitle ?? $content->name, $contents);
        $descriptions = array_map(fn ($content) => $content->seoDescription ?? $content->summary, $contents);

        $this->assertSame($titles, array_unique($titles));
        $this->assertSame($descriptions, array_unique($descriptions));
    }

    public function test_every_icon_is_available_to_the_interface(): void
    {
        $icons = File::get(resource_path('js/components/tools/tool-icon.tsx'));

        foreach (app(ToolRegistry::class)->all() as $key => $definition) {
            $this->assertMatchesRegularExpression(
                '/^\s*\'?'.preg_quote($definition->content()->icon, '/').'\'?[:,]/m',
                $icons,
                "The icon of [{$key}] is missing from tool-icon.tsx.",
            );
        }
    }
}
