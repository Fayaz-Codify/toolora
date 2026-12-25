<?php

namespace App\Modules\Core\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Seo\Data\SeoData;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Pages in the main navigation whose features are still to come. They stay out
 * of search results until they have real content.
 */
class PageController extends Controller
{
    public function pricing(): Response
    {
        return Inertia::render('pricing', [
            'seo' => new SeoData(
                title: 'Pricing',
                description: 'Every tool that works today is free to use, with no account needed.',
                canonical: route('pricing'),
                indexable: false,
            ),
        ]);
    }

    public function blog(): Response
    {
        return Inertia::render('blog', [
            'seo' => new SeoData(
                title: 'Blog',
                description: 'Guides and tutorials for the tools on this site.',
                canonical: route('blog'),
                indexable: false,
            ),
        ]);
    }
}
