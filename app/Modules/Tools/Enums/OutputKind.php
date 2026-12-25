<?php

namespace App\Modules\Tools\Enums;

enum OutputKind: string
{
    case Files = 'files';
    case Text = 'text';
    case Values = 'values';
}
