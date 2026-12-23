<?php

namespace Database\Seeders;

use App\Modules\Tools\Actions\SyncToolCatalog;
use Illuminate\Database\Seeder;

/**
 * Seeds the categories and the initial 20 tools from their definitions.
 */
class ToolCatalogSeeder extends Seeder
{
    public function run(SyncToolCatalog $sync): void
    {
        $sync->handle();
    }
}
