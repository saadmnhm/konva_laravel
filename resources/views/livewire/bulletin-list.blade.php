
<div>
    <div class="container mx-auto p-6">
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-3xl font-bold">My Bulletins</h1>
            <a href="/bulletin/create" class="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">+ Create New</a>
        </div>

        @if (session()->has('message'))
            <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                {{ session('message') }}
            </div>
        @endif

        @if(count($templates) > 0)
        <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4"> Templates</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                @foreach($templates as $template)
                    <div class="bg-yellow-50 border-2 border-yellow-300 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                        <div class="h-48 bg-gray-200 flex items-center justify-center">
                            @if($template->thumbnail)
                                <img src="{{ $template->thumbnail }}" alt="{{ $template->title }}" class="w-full h-full object-cover">
                            @else
                                <div class="text-gray-400 text-center">
                                    <svg class="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"/>
                                    </svg>
                                    <p class="mt-2">Template</p>
                                </div>
                            @endif
                        </div>
                        <div class="p-4">
                            <div class="flex items-center gap-2 mb-2">
                                <span class="bg-yellow-500 text-white text-xs px-2 py-1 rounded">TEMPLATE</span>
                                <h3 class="font-bold text-lg truncate">{{ $template->title }}</h3>
                            </div>
                            <p class="text-gray-600 text-sm mb-3 line-clamp-2">{{ $template->description ?: 'No description' }}</p>
                            <div class="flex gap-2">
                                <a href="/bulletin/{{ $template->id }}/edit" class="flex-1 bg-blue-500 text-white px-2 py-2 rounded text-center text-xs hover:bg-blue-600">Edit</a>
                                <a href="/bulletin/{{ $template->id }}/bulk-export" class="flex-1 bg-orange-500 text-white px-2 py-2 rounded text-center text-xs hover:bg-orange-600">Bulk Export</a>
                                <button wire:click="delete({{ $template->id }})" wire:confirm="Are you sure?" class="bg-red-500 text-white px-2 py-2 rounded text-xs hover:bg-red-600">×</button>
                            </div>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>
        @endif

        <h2 class="text-2xl font-bold mb-4">Bulletins</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            @forelse($bulletins as $bulletin)
                <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                    <div class="h-48 bg-gray-200 flex items-center justify-center">
                        @if($bulletin->thumbnail)
                            <img src="{{ $bulletin->thumbnail }}" alt="{{ $bulletin->title }}" class="w-full h-full object-cover">
                        @else
                            <div class="text-gray-400 text-center">
                                <svg class="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"/>
                                </svg>
                                <p class="mt-2">No preview</p>
                            </div>
                        @endif
                    </div>
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-2 truncate">{{ $bulletin->title }}</h3>
                        <p class="text-gray-600 text-sm mb-3 line-clamp-2">{{ $bulletin->description ?: 'No description' }}</p>
                        <div class="text-xs text-gray-500 mb-3">
                            {{ $bulletin->width }} x {{ $bulletin->height }} px
                        </div>
                        <div class="flex gap-2">
                            <a href="/bulletin/{{ $bulletin->id }}/edit" class="flex-1 bg-blue-500 text-white px-2 py-2 rounded text-center text-xs hover:bg-blue-600">Edit</a>
                            <a href="/bulletin/{{ $bulletin->id }}/export" class="flex-1 bg-green-500 text-white px-2 py-2 rounded text-center text-xs hover:bg-green-600">Export</a>
                            <button wire:click="delete({{ $bulletin->id }})" wire:confirm="Are you sure?" class="flex-1 bg-red-500 text-white px-2 py-2 rounded text-xs hover:bg-red-600">Delete</button>
                        </div>
                    </div>
                </div>
            @empty
                <div class="col-span-full text-center py-12">
                    <svg class="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                    <p class="text-gray-500 text-xl mb-4">No bulletins yet</p>
                    <a href="/bulletin/create" class="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 inline-block">Create Your First Bulletin</a>
                </div>
            @endforelse
        </div>

        <div class="mt-6">
            {{ $bulletins->links() }}
        </div>
    </div>
</div>