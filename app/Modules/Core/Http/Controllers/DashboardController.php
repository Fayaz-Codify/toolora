<?php

namespace App\Modules\Core\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Tools\Http\Resources\ToolCardResource;
use App\Modules\Tools\Services\ToolCatalog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request, ToolCatalog $catalog): Response
    {
        return Inertia::render('dashboard', [
            'tools' => ToolCardResource::collection($catalog->available())->resolve($request),
        ]);
    }
}
