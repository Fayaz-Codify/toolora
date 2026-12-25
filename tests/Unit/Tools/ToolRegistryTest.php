<?php

namespace Tests\Unit\Tools;

use App\Modules\Tools\Contracts\ToolProcessor;
use App\Modules\Tools\Enums\ProcessingEngine;
use App\Modules\Tools\Exceptions\InvalidToolRegistration;
use App\Modules\Tools\Services\ToolRegistry;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Tests\Fixtures\FakeTool;

class ToolRegistryTest extends TestCase
{
    public function test_finds_a_tool_by_its_key(): void
    {
        $registry = new ToolRegistry([$tool = new FakeTool]);

        $this->assertSame($tool, $registry->get('text.fake'));
        $this->assertNull($registry->find('text.unknown'));
    }

    public function test_an_unknown_key_is_reported(): void
    {
        $this->expectException(InvalidToolRegistration::class);

        (new ToolRegistry)->get('text.unknown');
    }

    public function test_the_same_key_cannot_be_registered_twice(): void
    {
        $this->expectException(InvalidToolRegistration::class);

        new ToolRegistry([new FakeTool(slug: 'one'), new FakeTool(slug: 'two')]);
    }

    public function test_two_tools_cannot_share_a_slug(): void
    {
        $this->expectException(InvalidToolRegistration::class);

        new ToolRegistry([new FakeTool(key: 'text.one'), new FakeTool(key: 'text.two')]);
    }

    /**
     * @return array<string, array{FakeTool, bool}>
     */
    public static function tools(): array
    {
        return [
            'browser tool without an interface' => [new FakeTool, false],
            'browser tool with an interface' => [new FakeTool(workspace: 'fake'), true],
            'server tool with only an interface' => [
                new FakeTool(engine: ProcessingEngine::Qpdf, workspace: 'fake'), false,
            ],
            'server tool with only a processor' => [
                new FakeTool(engine: ProcessingEngine::Qpdf, processor: ToolProcessor::class), false,
            ],
            'server tool with both' => [
                new FakeTool(engine: ProcessingEngine::Qpdf, workspace: 'fake', processor: ToolProcessor::class), true,
            ],
            'AI tool with only an interface' => [
                new FakeTool(engine: ProcessingEngine::AiProvider, workspace: 'fake'), false,
            ],
        ];
    }

    #[DataProvider('tools')]
    public function test_a_tool_counts_as_implemented_only_when_all_its_parts_exist(FakeTool $tool, bool $expected): void
    {
        $registry = new ToolRegistry([$tool]);

        $this->assertSame($expected ? ['text.fake'] : [], $registry->implementedKeys());
    }
}
