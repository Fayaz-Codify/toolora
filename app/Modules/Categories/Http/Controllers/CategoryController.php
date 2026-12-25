<?php

namespace App\Modules\Categories\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Categories\Http\Resources\CategoryResource;
use App\Modules\Categories\Models\Category;
use App\Modules\Seo\Data\SeoData;
use App\Modules\Seo\Services\StructuredData;
use App\Modules\Tools\Models\Tool;
use App\Modules\Tools\Services\ToolCatalog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function show(Request $request, string $slug, ToolCatalog $catalog, StructuredData $structuredData): Response
    {
        $categories = $catalog->categories();
        $category = $categories->firstWhere('slug', $slug) ?? abort(404);

        return Inertia::render('categories/show', [
            'seo' => new SeoData(
                title: $category->seo_title ?? $category->name,
                description: $category->seo_description ?? $category->description,
                canonical: route('categories.show', $category->slug),
                // A page where nothing works yet has nothing to offer a searcher.
                indexable: $category->tools->contains(fn (Tool $tool): bool => $tool->isAvailable()),
                structuredData: [$structuredData->breadcrumbs([
                    ['name' => 'Home', 'url' => route('home')],
                    ['name' => 'All tools', 'url' => route('tools.index')],
                    ['name' => $category->name, 'url' => route('categories.show', $category->slug)],
                ])],
            ),
            'category' => (new CategoryResource($category))->resolve($request),
            'otherCategories' => CategoryResource::collection(
                $categories
                    ->reject(fn (Category $other): bool => $other->is($category))
                    ->map(fn (Category $other): Category => $other->withoutRelations())
                    ->values(),
            )->resolve($request),
        ]);
    }
}
