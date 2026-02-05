<?php

use Illuminate\Support\Facades\Route;
use Livewire\Volt\Volt;
use App\Http\Controllers\BulletinController;
use App\Http\Livewire\BulletinList;
use App\Http\Livewire\BulletinEditor;
use App\Http\Livewire\BulkExport;
use App\Http\Livewire\StudentManager;

Route::get('/', function () {
    return redirect('/bulletins');
});

// Bulletin routes
Volt::route('/bulletins', BulletinList::class)->name('bulletins.index');
Volt::route('/bulletin/create', BulletinEditor::class)->name('bulletins.create');
Volt::route('/bulletin/{id}/edit', BulletinEditor::class)->name('bulletins.edit');

Route::get('/bulletin/{id}/export', [BulletinController::class, 'exportImage'])->name('bulletins.export');
Route::get('/bulletin/{id}/pdf', [BulletinController::class, 'exportPDF'])->name('bulletins.pdf');


