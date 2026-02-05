<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Export {{ $bulletin->title }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-8">
    <div class="container mx-auto">
        <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h1 class="text-2xl font-bold mb-4">Export: {{ $bulletin->title }}</h1>
            <div class="flex gap-4 mb-6">
                <button onclick="exportAsImage()" class="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">
                     Download as PNG
                </button>
                <a href="/bulletin/{{ $bulletin->id }}/pdf" class="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600 inline-block">
                     Download as PDF
                </a>
                <a href="/bulletin/{{ $bulletin->id }}/edit" class="bg-gray-500 text-white px-6 py-3 rounded hover:bg-gray-600 inline-block">
                     Back to Editor
                </a>
            </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div id="bulletin-canvas" class="border-2 border-gray-300 inline-block"></div>
        </div>
    </div>

    <script>
        let editor;
        
        document.addEventListener('DOMContentLoaded', function() {
            editor = new BulletinEditor('bulletin-canvas', {
                width: {{ $bulletin->width }},
                height: {{ $bulletin->height }},
                backgroundColor: '{{ $bulletin->background_color }}'
            });

            @if($bulletin->canvas_data)
                editor.loadJSON(@json(json_encode($bulletin->canvas_data)));
            @endif
        });

        function exportAsImage() {
            const dataURL = editor.exportImage();
            const link = document.createElement('a');
            link.download = '{{ $bulletin->title }}.png';
            link.href = dataURL;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    </script>
</body>
</html>
