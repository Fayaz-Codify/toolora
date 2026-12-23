<?php

namespace App\Modules\Tools\Data;

final readonly class SyncReport
{
    /**
     * @param  list<string>  $created  Keys added to the database
     * @param  list<string>  $released  Keys that became available
     * @param  list<string>  $orphaned  Keys in the database with no definition in the code
     */
    public function __construct(
        public array $created,
        public array $released,
        public array $orphaned,
    ) {}
}
