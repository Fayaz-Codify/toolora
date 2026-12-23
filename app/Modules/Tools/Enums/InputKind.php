<?php

namespace App\Modules\Tools\Enums;

enum InputKind: string
{
    case Files = 'files';
    case Text = 'text';
    case Fields = 'fields';
    case None = 'none';
}
