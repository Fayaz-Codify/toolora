<?php

namespace App\Modules\Core\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Categories\Http\Resources\CategoryResource;
use App\Modules\Seo\Data\SeoData;
use App\Modules\Seo\Services\StructuredData;
use App\Modules\Tools\Http\Resources\ToolCardResource;
use App\Modules\Tools\Http\Resources\ToolResource;
use App\Modules\Tools\Services\ToolCatalog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(Request $request, ToolCatalog $catalog, StructuredData $structuredData): Response
    {
        /** @var list<array{question: string, answer: string}> $faqs */
        $faqs = config()->array('site.home.faqs');

        return Inertia::render('home', [
            'seo' => new SeoData(
                title: config()->string('site.home.seo_title'),
                description: config()->string('site.home.seo_description'),
                canonical: route('home'),
                structuredData: [$structuredData->website(), $structuredData->faqs($faqs)],
            ),
            'showcase' => $this->showcase($request, $catalog),
            'popularTools' => ToolCardResource::collection($catalog->popular())->resolve($request),
            'featuredTools' => ToolResource::collection($catalog->featured())->resolve($request),
            'recentTools' => ToolCardResource::collection($catalog->recentlyAdded())->resolve($request),
            'categories' => CategoryResource::collection($catalog->categories())->resolve($request),
            'faqs' => $faqs,
        ]);
    }

    /**
     * The tool that runs inside the hero, as long as it is switched on.
     *
     * @return array<string, mixed>|null
     */
    private function showcase(Request $request, ToolCatalog $catalog): ?array
    {
        $tool = $catalog->available()->firstWhere('key', 'generator.password');

        return $tool === null ? null : (new ToolCardResource($tool))->resolve($request);
    }
}
