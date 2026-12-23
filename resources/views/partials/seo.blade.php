{{--
    Used when the SSR server is not running, so crawlers still get complete
    metadata. Each data-inertia value matches a head-key in
    resources/js/components/site/seo-head.tsx, which lets React take these tags
    over instead of adding a second copy. Keep the two files in step.
--}}
<title data-inertia="">{{ $seo['title'] }} - {{ config('app.name') }}</title>
<meta data-inertia="description" name="description" content="{{ $seo['description'] }}">
<link data-inertia="canonical" rel="canonical" href="{{ $seo['canonical'] }}">
@unless ($seo['indexable'])
    <meta data-inertia="robots" name="robots" content="noindex, follow">
@endunless
<meta data-inertia="og:site_name" property="og:site_name" content="{{ config('app.name') }}">
<meta data-inertia="og:type" property="og:type" content="website">
<meta data-inertia="og:title" property="og:title" content="{{ $seo['title'] }}">
<meta data-inertia="og:description" property="og:description" content="{{ $seo['description'] }}">
<meta data-inertia="og:url" property="og:url" content="{{ $seo['canonical'] }}">
<meta data-inertia="og:image" property="og:image" content="{{ $seo['image'] }}">
<meta data-inertia="twitter:card" name="twitter:card" content="summary_large_image">
@foreach ($seo['structuredData'] as $index => $document)
    <script data-inertia="structured-data-{{ $index }}" type="application/ld+json">{!! $document !!}</script>
@endforeach
