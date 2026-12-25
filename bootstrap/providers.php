<?php

use App\Modules\Tools\Providers\ToolsServiceProvider;
use App\Providers\AppServiceProvider;
use App\Providers\FortifyServiceProvider;

return [
    AppServiceProvider::class,
    FortifyServiceProvider::class,
    ToolsServiceProvider::class,
];
