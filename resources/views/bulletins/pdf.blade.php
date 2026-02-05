<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{{ $bulletin->title }}</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
        }
        .bulletin-container {
            width: {{ $bulletin->width }}px;
            height: {{ $bulletin->height }}px;
            background-color: {{ $bulletin->background_color }};
            position: relative;
        }
        .element {
            position: absolute;
        }
    </style>
</head>
<body>
    <div class="bulletin-container">
        @if($bulletin->thumbnail)
            <img src="{{ $bulletin->thumbnail }}" style="width: 100%; height: 100%;" />
        @else
            <div style="padding: 20px;">
                <h1>{{ $bulletin->title }}</h1>
                @if($bulletin->description)
                    <p>{{ $bulletin->description }}</p>
                @endif
            </div>
        @endif
    </div>
</body>
</html>
