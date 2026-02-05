<?php

namespace App\Http\Livewire;
use Livewire\Component;
use App\Models\Bulletin;
use App\Models\Student;
use Livewire\Attributes\Layout;

#[Layout('layouts.editor')]

class BulletinEditor extends Component
{
    public $bulletinId = null;
    public $title = '';
    public $id = null;
    public $description = '';
    public $width = 794; 
    public $height = 1123; 
    public $backgroundColor = '#ffffff';
    public $canvasData = null;
    public $isTemplate = false;
    public $students = [];
    public $selectedStudentId = null;
    public $params = []; 

    public function mount($id = null)
    {
         $this->id = $id; 
        if ($id) {
            $bulletin = Bulletin::findOrFail($id);
            $this->bulletinId = $bulletin->id;
            $this->title = $bulletin->title;
            $this->description = $bulletin->description;
            $this->width = $bulletin->width;
            $this->height = $bulletin->height;
            $this->backgroundColor = $bulletin->background_color;
            $this->canvasData = $bulletin->canvas_data;
            $this->isTemplate = $bulletin->is_template;
        }
        
        $this->students = Student::orderBy('name')->get()->toArray();
        
        if (empty($this->params)) {
            $this->params = [
                'name' => 'Student Name',
                'class' => 'Class',
                'average' => '0.00',
                'year' => date('Y'),
                'date' => date('Y-m-d'),
                'school' => 'School Name'
            ];
        }
    }

    public function updatedSelectedStudentId($studentId)
    {
        if (empty($studentId)) {
            $this->params = [
                'name' => 'Student Name',
                'class' => 'Class',
                'average' => '0.00',
                'year' => date('Y'),
                'date' => date('Y-m-d'),
                'school' => 'School Name'
            ];
        } else {
            $student = Student::find($studentId);
            if ($student) {
                $this->params = [
                    'name' => $student->name,
                    'class' => $student->class,
                    'average' => number_format($student->average, 2),
                    'year' => $student->year,
                    'date' => date('Y-m-d'),
                    'school' => 'School Name' 
                ];
            }
        }
        
        $this->dispatch('render-student', data: $this->params);
    }

    public function save($canvasJson)
    {
        $this->validate([
            'title' => 'required|string|max:255',
        ]);

        $data = [
            'title' => $this->title,
            'description' => $this->description,
            'width' => $this->width,
            'height' => $this->height,
            'background_color' => $this->backgroundColor,
            'canvas_data' => json_decode($canvasJson, true),
            'is_template' => $this->isTemplate,
        ];

        if ($this->bulletinId) {
            $bulletin = Bulletin::find($this->bulletinId);
            $bulletin->update($data);
        } else {
            $bulletin = Bulletin::create($data);
            $this->bulletinId = $bulletin->id;
        }

        session()->flash('message', 'Bulletin saved successfully!');
        return $bulletin->id;
    }

    public function exportPdf($imageData)
    {
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdf.bulletin', ['image' => $imageData]);
        return response()->streamDownload(function () use ($pdf) {
            echo $pdf->output();
        }, 'bulletin.pdf');
    }

    public function render()
    {
        return view('livewire.bulletin-editor');
    }
}