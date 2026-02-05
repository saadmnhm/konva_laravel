<?php

namespace App\Http\Livewire;

use Livewire\Component;
use App\Models\Student;
use Livewire\Attributes\Layout;

#[Layout('layouts.app')]

class StudentManager extends Component
{
    public $students = [];
    public $name = '';
    public $class = '';
    public $average = '';
    public $year;
    public $editingId = null;

    public function mount()
    {
        $this->year = date('Y');
        $this->loadStudents();
    }

    public function loadStudents()
    {
        $this->students = Student::orderBy('name')->get()->toArray();
    }

    public function save()
    {
        $this->validate([
            'name' => 'required|string|max:255',
            'class' => 'required|string|max:50',
            'average' => 'required|numeric|min:0|max:20',
            'year' => 'required|integer',
        ]);

        if ($this->editingId) {
            $student = Student::find($this->editingId);
            $student->update([
                'name' => $this->name,
                'class' => $this->class,
                'average' => $this->average,
                'year' => $this->year,
            ]);
            session()->flash('message', 'Student updated successfully!');
        } else {
            Student::create([
                'name' => $this->name,
                'class' => $this->class,
                'average' => $this->average,
                'year' => $this->year,
            ]);
            session()->flash('message', 'Student created successfully!');
        }

        $this->reset(['name', 'class', 'average', 'editingId']);
        $this->year = date('Y');
        $this->loadStudents();
    }

    public function edit($id)
    {
        $student = Student::find($id);
        if ($student) {
            $this->editingId = $student->id;
            $this->name = $student->name;
            $this->class = $student->class;
            $this->average = $student->average;
            $this->year = $student->year;
        }
    }

    public function delete($id)
    {
        Student::destroy($id);
        session()->flash('message', 'Student deleted successfully!');
        $this->loadStudents();
    }

    public function cancel()
    {
        $this->reset(['name', 'class', 'average', 'editingId']);
        $this->year = date('Y');
    }

    public function render()
    {
        return view('livewire.student-manager');
    }
}
