<?php

namespace App\Modules\Seo\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Response;

class RobotsController extends Controller
{
    /**
     * A route instead of a file in public/, because the sitemap line needs the
     * full address of whichever site is answering.
     */
    public function __invoke(): Response
    {
        $lines = [
            'User-agent: *',
            'Disallow: /dashboard',
            'Disallow: /settings',
            'Disallow: /search/',
            '',
            'Sitemap: '.route('sitemap'),
            '',
        ];

        return response(implode("\n", $lines))->header('Content-Type', 'text/plain');
    }
}
