<?php

namespace App\Http\Livewire;

use Livewire\Component;
use Livewire\WithPagination;
use App\Models\Bulletin;
use Livewire\Attributes\Layout;

#[Layout('layouts.app')]
class BulletinList extends Component
{
    use WithPagination;

    protected $paginationTheme = 'tailwind';

    public function render()
    {
        return view('livewire.bulletin-list', [
            'bulletins' => Bulletin::where('is_template', false)->latest()->paginate(12),
            'templates' => Bulletin::where('is_template', true)->latest()->get(),
        ]);
    }

    public function delete($id)
    {
        Bulletin::findOrFail($id)->delete();
        session()->flash('message', 'Bulletin deleted successfully!');
    }
}
