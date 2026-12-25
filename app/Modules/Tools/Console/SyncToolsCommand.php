<?php

namespace App\Modules\Tools\Console;

use App\Modules\Tools\Actions\SyncToolCatalog;
use Illuminate\Console\Command;

class SyncToolsCommand extends Command
{
    /**
     * @var string
     */
    protected $signature = 'tools:sync';

    /**
     * @var string
     */
    protected $description = 'Add newly registered tools and categories to the database';

    public function handle(SyncToolCatalog $sync): int
    {
        $report = $sync->handle();

        $this->components->info(sprintf(
            '%d added, %d newly available.',
            count($report->created),
            count($report->released),
        ));

        foreach ($report->orphaned as $key) {
            $this->components->warn("[{$key}] is in the database but no longer registered, so it is hidden.");
        }

        return self::SUCCESS;
    }
}
