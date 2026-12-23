<?php

namespace App\Modules\Tools\Providers;

use App\Modules\Tools\Console\SyncToolsCommand;
use App\Modules\Tools\Contracts\ToolDefinition;
use App\Modules\Tools\Services\ToolRegistry;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Contracts\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class ToolsServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(ToolRegistry::class, function (Application $app): ToolRegistry {
            /** @var list<class-string<ToolDefinition>> $definitions */
            $definitions = config()->array('tools.definitions');

            return new ToolRegistry(array_map(
                fn (string $definition): ToolDefinition => $app->make($definition),
                $definitions,
            ));
        });
    }

    public function boot(): void
    {
        $this->commands([SyncToolsCommand::class]);

        RateLimiter::for('tool-search', fn (Request $request) => Limit::perMinute(120)->by(
            $request->user()?->getAuthIdentifier() ?? $request->ip(),
        ));
    }
}
