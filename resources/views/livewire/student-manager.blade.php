<div class="container py-4">
    <div class="row">
        <div class="col-md-12">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h2>Student Management</h2>
                <a href="{{ route('bulletins.index') }}" class="btn btn-secondary">
                    <i class="bi bi-arrow-left"></i> Back to Bulletins
                </a>
            </div>

            @if (session()->has('message'))
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    {{ session('message') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            @endif

            <div class="card mb-4">
                <div class="card-header">
                    <h5 class="mb-0">{{ $editingId ? 'Edit Student' : 'Add New Student' }}</h5>
                </div>
                <div class="card-body">
                    <form wire:submit.prevent="save">
                        <div class="row g-3">
                            <div class="col-md-4">
                                <label class="form-label">Name</label>
                                <input type="text" wire:model="name" class="form-control" placeholder="Student Name">
                                @error('name') <span class="text-danger small">{{ $message }}</span> @enderror
                            </div>
                            <div class="col-md-3">
                                <label class="form-label">Class</label>
                                <input type="text" wire:model="class" class="form-control" placeholder="e.g., 3A">
                                @error('class') <span class="text-danger small">{{ $message }}</span> @enderror
                            </div>
                            <div class="col-md-2">
                                <label class="form-label">Average</label>
                                <input type="number" step="0.01" wire:model="average" class="form-control" placeholder="0.00">
                                @error('average') <span class="text-danger small">{{ $message }}</span> @enderror
                            </div>
                            <div class="col-md-2">
                                <label class="form-label">Year</label>
                                <input type="number" wire:model="year" class="form-control">
                                @error('year') <span class="text-danger small">{{ $message }}</span> @enderror
                            </div>
                            <div class="col-md-1 d-flex align-items-end">
                                <button type="submit" class="btn btn-primary w-100">
                                    <i class="bi bi-{{ $editingId ? 'check' : 'plus' }}-lg"></i>
                                </button>
                                @if($editingId)
                                    <button type="button" wire:click="cancel" class="btn btn-secondary w-100 ms-1">
                                        <i class="bi bi-x-lg"></i>
                                    </button>
                                @endif
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0">Students List ({{ count($students) }})</h5>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Class</th>
                                    <th>Average</th>
                                    <th>Year</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @forelse($students as $student)
                                    <tr>
                                        <td>{{ $student['id'] }}</td>
                                        <td>{{ $student['name'] }}</td>
                                        <td>{{ $student['class'] }}</td>
                                        <td>{{ number_format($student['average'], 2) }}</td>
                                        <td>{{ $student['year'] }}</td>
                                        <td>
                                            <button wire:click="edit({{ $student['id'] }})" class="btn btn-sm btn-outline-primary">
                                                <i class="bi bi-pencil"></i>
                                            </button>
                                            <button wire:click="delete({{ $student['id'] }})" 
                                                    onclick="return confirm('Are you sure?')" 
                                                    class="btn btn-sm btn-outline-danger">
                                                <i class="bi bi-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                @empty
                                    <tr>
                                        <td colspan="6" class="text-center text-muted">No students found. Add one above.</td>
                                    </tr>
                                @endforelse
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
