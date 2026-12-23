<?php

namespace App\Modules\Tools\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Categories\Http\Resources\CategoryResource;
use App\Modules\Seo\Data\SeoData;
use App\Modules\Seo\Services\StructuredData;
use App\Modules\Tools\Http\Requests\SearchToolsRequest;
use App\Modules\Tools\Http\Resources\ToolCardResource;
use App\Modules\Tools\Http\Resources\ToolResource;
use App\Modules\Tools\Models\Tool;
use App\Modules\Tools\Services\ToolCatalog;
use App\Modules\Tools\Services\ToolSearch;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ToolController extends Controller
{
    public function index(SearchToolsRequest $request, ToolCatalog $catalog, ToolSearch $search): Response
    {
        $term = $request->searchTerm();

        return Inertia::render('tools/index', [
            'seo' => new SeoData(
                title: $term === '' ? 'All tools' : "Search results for \"{$term}\"",
                description: 'Browse every tool by category, from image and PDF tools to calculators and generators.',
                canonical: route('tools.index'),
                indexable: $term === '',
            ),
            'search' => $term,
            'results' => $term === '' ? null : ToolCardResource::collection($search->search($term))->resolve($request),
            'categories' => CategoryResource::collection($catalog->categories())->resolve($request),
        ]);
    }

    public function show(Request $request, string $slug, ToolCatalog $catalog, StructuredData $structuredData): Response
    {
        $tool = Tool::query()->listed()->with('category')->where('slug', $slug)->firstOrFail();
        $available = $tool->isAvailable();

        $breadcrumbs = $structuredData->breadcrumbs([
            ['name' => 'Home', 'url' => route('home')],
            ['name' => $tool->category->name, 'url' => route('categories.show', $tool->category->slug)],
            ['name' => $tool->name, 'url' => route('tools.show', $tool->slug)],
        ]);

        return Inertia::render('tools/show', [
            'seo' => new SeoData(
                title: $tool->seo_title ?? $tool->name,
                description: $tool->seo_description ?? $tool->summary,
                canonical: route('tools.show', $tool->slug),
                indexable: $available,
                structuredData: $available
                    ? array_values(array_filter([
                        $breadcrumbs,
                        $structuredData->tool($tool),
                        $tool->faqs === [] ? null : $structuredData->faqs($tool->faqs),
                    ]))
                    : [$breadcrumbs],
            ),
            'tool' => (new ToolResource($tool))->resolve($request),
            'category' => (new CategoryResource($tool->category))->resolve($request),
            'relatedTools' => ToolCardResource::collection($catalog->relatedTo($tool))->resolve($request),
        ]);
    }
}
