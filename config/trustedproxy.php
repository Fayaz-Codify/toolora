<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Trusted Proxies
    |--------------------------------------------------------------------------
    |
    | Addresses of the load balancer or CDN in front of the application, as a
    | comma separated list, or "*" when every request arrives through one.
    | Without this, links are generated with http:// behind a TLS proxy and
    | rate limits see the proxy's address instead of the visitor's.
    |
    */

    'proxies' => env('TRUSTED_PROXIES'),

];
