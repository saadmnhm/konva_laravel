<!DOCTYPE html>
<html lang="en" >
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title ?? 'BotiDoc Canvas Editor' }}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-LN+7fdVzj6u52u30Kp6M/trliBMCMKTyK833zpbD+pXdCLuTusPj697FH4R/5mcr" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css">
    <link rel="stylesheet" href="https://storage.googleapis.com/code.getmdl.io/1.1.0/material.indigo-pink.min.css">
    <link rel="stylesheet" href="{{ asset('assets/css/sidetabs.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/style.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/driver.js@latest/dist/driver.css"/>
    @livewireStyles
</head>
<body>


    {{ $slot }}

    
    <!-- Core Libraries -->
    <script src="https://unpkg.com/konva@9/konva.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    
    <!-- New Core Editor Modules (v2.0) -->
    <script src="{{ asset('assets/js/editor/core/HistoryManager.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/ElementManager2.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/SelectionManager2.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/TableManager.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/ImageManager.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/EffectsManager.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/ExportManager2.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/UIManager2.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/ShortcutManager2.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/BulletinEditor.js') }}"></script>
    <script src="{{ asset('assets/js/editor/core/init.js') }}"></script>
    
    <!-- Legacy modules (for backward compatibility) -->
    
    <script src="{{ asset('assets/js/editor/livewire-bridge.js') }}"></script>

<script></script>
    @livewireScripts
</body>
</html>