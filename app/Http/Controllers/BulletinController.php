<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Bulletin;
use Barryvdh\DomPDF\Facade\Pdf;

class BulletinController extends Controller
{
    public function exportPDF($id)
    {
        $bulletin = Bulletin::findOrFail($id);
        
        $pdf = Pdf::loadView('bulletins.pdf', [
            'bulletin' => $bulletin
        ]);
        
        $pdf->setPaper([0, 0, $bulletin->width, $bulletin->height], 'portrait');
        
        return $pdf->download($bulletin->title . '.pdf');
    }

    public function exportImage($id)
    {
        $bulletin = Bulletin::findOrFail($id);
        
        return view('bulletins.export-image', [
            'bulletin' => $bulletin
        ]);
    }
}

