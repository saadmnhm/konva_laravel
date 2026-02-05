<?php

namespace App\Http\Livewire;

use Livewire\Component;
use App\Models\Bulletin;
use App\Models\Student;
use Illuminate\Support\Facades\Storage;
use ZipArchive;

class BulkExport extends Component
{
    public $templateId;
    public $template;
    public $students;
    public $selectedStudents = [];
    
    public function mount($templateId)
    {
        $this->templateId = $templateId;
        $this->template = Bulletin::where('is_template', true)->findOrFail($templateId);
        $this->students = Student::all();
    }

    public function exportAll($imagesData)
    {
        // imagesData is an array of base64 images keyed by student ID
        $imagesData = json_decode($imagesData, true);
        
        $zipFileName = 'bulletins_' . time() . '.zip';
        $zipPath = storage_path('app/public/' . $zipFileName);
        
        $zip = new ZipArchive();
        if ($zip->open($zipPath, ZipArchive::CREATE) === TRUE) {
            foreach ($imagesData as $studentId => $imageData) {
                $student = Student::find($studentId);
                if ($student) {
                    // Generate PDF
                    $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('pdf.bulletin', ['image' => $imageData]);
                    $pdfContent = $pdf->output();
                    
                    // Add to zip
                    $fileName = $student->name . '_' . $student->class . '.pdf';
                    $zip->addFromString($fileName, $pdfContent);
                }
            }
            $zip->close();
        }
        
        return response()->download($zipPath)->deleteFileAfterSend(true);
    }

    public function render()
    {
        return view('livewire.bulk-export');
    }
}
