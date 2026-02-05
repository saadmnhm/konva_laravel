<div>
    <div class="container mx-auto p-6">
        <div class="bg-white rounded-lg shadow-lg p-6">
            <h1 class="text-3xl font-bold mb-6">Bulk Export - {{ $template->title }}</h1>

            <div class="mb-6">
                <h3 class="text-lg font-semibold mb-2">Select Students:</h3>
                <div class="space-y-2 max-h-96 overflow-y-auto border rounded p-4">
                    <label class="flex items-center gap-2">
                        <input type="checkbox" id="select-all" class="rounded">
                        <span class="font-medium">Select All</span>
                    </label>
                    <hr>
                    @foreach($students as $student)
                        <label class="flex items-center gap-2">
                            <input type="checkbox" class="rounded student-checkbox" value="{{ $student->id }}" data-student="{{ json_encode($student) }}">
                            <span>{{ $student->name }} - {{ $student->class }} (Average: {{ $student->average }})</span>
                        </label>
                    @endforeach
                </div>
            </div>

            <div class="mb-6">
                <h3 class="text-lg font-semibold mb-2">Preview:</h3>
                <div class="border-2 border-gray-300 rounded inline-block">
                    <div id="preview-canvas"></div>
                </div>
            </div>

            <button onclick="exportSelected()" class="bg-indigo-500 text-white px-6 py-3 rounded hover:bg-indigo-600">
                Export Selected to ZIP
            </button>
        </div>
    </div>

    @script
    <script>
        let previewEditor = null;
        
        document.addEventListener('DOMContentLoaded', function() {
            previewEditor = new BulletinEditor('preview-canvas', {
                width: {{ $template->width }},
                height: {{ $template->height }},
                backgroundColor: '{{ $template->background_color }}'
            });

            @if($template->canvas_data)
                previewEditor.loadJSON(@json(json_encode($template->canvas_data)));
            @endif

            document.getElementById('select-all').addEventListener('change', function(e) {
                document.querySelectorAll('.student-checkbox').forEach(checkbox => {
                    checkbox.checked = e.target.checked;
                });
            });

            document.querySelectorAll('.student-checkbox').forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    if (this.checked) {
                        const studentData = JSON.parse(this.dataset.student);
                        previewEditor.renderTemplate(studentData);
                    }
                });
            });
        });

        async function exportSelected() {
            const selectedCheckboxes = document.querySelectorAll('.student-checkbox:checked');
            if (selectedCheckboxes.length === 0) {
                alert('Please select at least one student');
                return;
            }

            const imagesData = {};
            
            const tempContainer = document.createElement('div');
            tempContainer.style.display = 'none';
            document.body.appendChild(tempContainer);
            tempContainer.id = 'temp-canvas-container';

            for (const checkbox of selectedCheckboxes) {
                const studentData = JSON.parse(checkbox.dataset.student);
                
                const tempEditor = new BulletinEditor('temp-canvas-container', {
                    width: {{ $template->width }},
                    height: {{ $template->height }},
                    backgroundColor: '{{ $template->background_color }}'
                });
                
                tempEditor.loadJSON(@json(json_encode($template->canvas_data)));
                
                tempEditor.renderTemplate(studentData);
                
                const imageData = tempEditor.exportImage();
                imagesData[studentData.id] = imageData;
                
                tempEditor.stage.destroy();
            }
            
            document.body.removeChild(tempContainer);
            
            $wire.exportAll(JSON.stringify(imagesData));
        }
    </script>
    @endscript
</div>
