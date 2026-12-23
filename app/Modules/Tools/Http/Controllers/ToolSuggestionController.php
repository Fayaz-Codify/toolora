<?php

namespace App\Modules\Tools\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Tools\Http\Requests\SearchToolsRequest;
use App\Modules\Tools\Http\Resources\ToolCardResource;
use App\Modules\Tools\Services\ToolSearch;
use Illuminate\Http\JsonResponse;

class ToolSuggestionController extends Controller
{
    private const LIMIT = 6;

    public function __invoke(SearchToolsRequest $request, ToolSearch $search): JsonResponse
    {
        return response()->json([
            'tools' => ToolCardResource::collection(
                $search->search($request->searchTerm(), self::LIMIT),
            )->resolve($request),
        ]);
    }
}
