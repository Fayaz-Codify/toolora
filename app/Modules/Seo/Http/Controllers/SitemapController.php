<?php

namespace App\Modules\Seo\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Categories\Models\Category;
use App\Modules\Tools\Models\Tool;
use App\Modules\Tools\Services\ToolCatalog;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    /**
     * Lists the pages search engines may index, so it leaves out unfinished
     * tools and categories where nothing works yet.
     */
    public function __invoke(ToolCatalog $catalog): Response
    {
        $tools = $catalog->available();
        $categories = $tools
            ->map(fn (Tool $tool): Category => $tool->category)
            ->unique('id')
            ->sortBy('sort_order');

        $urls = [
            ['loc' => route('home'), 'lastmod' => null],
            ['loc' => route('tools.index'), 'lastmod' => null],
            ...$categories->map(fn (Category $category): array => [
                'loc' => route('categories.show', $category->slug),
                'lastmod' => $category->updated_at?->toAtomString(),
            ])->values(),
            ...$tools->map(fn (Tool $tool): array => [
                'loc' => route('tools.show', $tool->slug),
                'lastmod' => $tool->updated_at?->toAtomString(),
            ])->values(),
        ];

        return response()
            ->view('sitemap', ['urls' => $urls])
            ->header('Content-Type', 'application/xml');
    }
}
