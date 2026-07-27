<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">

        <meta
            name="viewport"
            content="width=device-width, initial-scale=1"
        >

        <meta
            name="csrf-token"
            content="{{ csrf_token() }}"
        >

        <title inertia>
            {{ config('app.name', 'Principal Transfer System') }}
        </title>

        <meta
            name="description"
            content="Online principal transfer application and management system for Sabaragamuwa Province."
        >

        <!-- Fonts -->
        <link
            rel="preconnect"
            href="https://fonts.bunny.net"
        >

        <link
            href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap"
            rel="stylesheet"
        >

        <!-- Favicons -->
        <link
            rel="icon"
            type="image/png"
            href="{{ asset('images/logo.png') }}"
        >

        <link
            rel="shortcut icon"
            href="{{ asset('favicon.ico') }}"
        >

        <link
            rel="apple-touch-icon"
            href="{{ asset('apple-touch-icon.png') }}"
        >

        <!-- Open Graph -->
        <meta
            property="og:type"
            content="website"
        >

        <meta
            property="og:site_name"
            content="{{ config('app.name', 'Principal Transfer System') }}"
        >

        <meta
            property="og:title"
            content="Principal Transfer System"
        >

        <meta
            property="og:description"
            content="Online principal transfer application and management system for Sabaragamuwa Province."
        >

        <meta
            property="og:url"
            content="{{ url()->current() }}"
        >

        <meta
            property="og:image"
            content="{{ asset('images/social-preview.png') }}"
        >

        <meta
            property="og:image:secure_url"
            content="{{ asset('images/social-preview.png') }}"
        >

        <meta
            property="og:image:type"
            content="image/png"
        >

        <meta
            property="og:image:width"
            content="1200"
        >

        <meta
            property="og:image:height"
            content="630"
        >

        <meta
            property="og:image:alt"
            content="Principal Transfer System"
        >

        <!-- Twitter / X -->
        <meta
            name="twitter:card"
            content="summary_large_image"
        >

        <meta
            name="twitter:title"
            content="Principal Transfer System"
        >

        <meta
            name="twitter:description"
            content="Online principal transfer application and management system for Sabaragamuwa Province."
        >

        <meta
            name="twitter:image"
            content="{{ asset('images/social-preview.png') }}"
        >

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite([
            'resources/js/app.jsx',
            "resources/js/Pages/{$page['component']}.jsx",
        ])
        @inertiaHead
    </head>

    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
