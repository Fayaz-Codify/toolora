<?php

use App\Modules\Categories\Http\Controllers\CategoryController;
use App\Modules\Tools\Http\Controllers\ToolController;
use App\Modules\Tools\Http\Controllers\ToolSuggestionController;
use Illuminate\Support\Facades\Route;

Route::get('tools', [ToolController::class, 'index'])->middleware('throttle:tool-search')->name('tools.index');
Route::get('tools/{slug}', [ToolController::class, 'show'])->name('tools.show');

Route::redirect('categories', '/tools');
Route::get('categories/{slug}', [CategoryController::class, 'show'])->name('categories.show');

Route::get('search/suggestions', ToolSuggestionController::class)
    ->middleware('throttle:tool-search')
    ->name('search.suggestions');
