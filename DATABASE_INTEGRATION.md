# Dynamic Data System - Database Integration

## Overview
The bulletin editor now uses **database-driven dynamic data** instead of API calls. All student data comes from the MySQL database through Laravel's Eloquent ORM.

## How It Works

### 1. Database Structure
Students are stored in the `students` table with these fields:
- `id` - Primary key
- `name` - Student's full name
- `class` - Class identifier (e.g., "3A", "2B")
- `average` - Academic average (decimal, 0-20)
- `year` - Academic year
- `created_at` / `updated_at` - Timestamps

### 2. Student Management
Access the student management interface at: **`/students`**

Features:
- Add new students
- Edit existing students
- Delete students
- View all students in a sortable table

### 3. Using Dynamic Data in Bulletins

#### Step 1: Create Text with Placeholders
In the bulletin editor, add text elements with placeholders using double curly braces:

```
Student: {{ name }}
Class: {{ class }}
Average: {{ average }}
Year: {{ year }}
Date: {{ date }}
School: {{ school }}
```

#### Step 2: Select a Student
Use the student dropdown in the editor's navbar to select a student from the database. The placeholders will automatically update with real data.

#### Available Placeholders:
- `{{ name }}` - Student's full name from database
- `{{ class }}` - Student's class from database
- `{{ average }}` - Student's average (formatted to 2 decimals)
- `{{ year }}` - Academic year from database
- `{{ date }}` - Current date (auto-generated)
- `{{ school }}` - School name (placeholder - can be extended)

### 4. Backend Architecture

**Models:**
- `App\Models\Student` - Eloquent model for students table

**Livewire Components:**
- `App\Http\Livewire\BulletinEditor` - Main editor with dynamic data integration
- `App\Http\Livewire\StudentManager` - CRUD interface for students

**Data Flow:**
1. Component loads students from database: `Student::orderBy('name')->get()`
2. User selects student in dropdown
3. `updatedSelectedStudentId()` method triggers
4. Student data fetched and formatted into `$params` array
5. Livewire dispatches `render-student` event with data
6. JavaScript listener receives data and calls `applyDynamicData()`
7. Canvas text nodes are updated with real values

### 5. Example Data
If no student is selected, the system uses example placeholder values:
- name: "Student Name"
- class: "Class"
- average: "0.00"
- year: Current year
- date: Current date
- school: "School Name"

### 6. Seeding the Database

To populate the database with 50 sample students:
```bash
php artisan db:seed
```

This will create fake students with realistic data using Laravel Factories.

### 7. Extending the System

#### Add New Student Fields:
1. Create migration: `php artisan make:migration add_field_to_students_table`
2. Add field to `$fillable` array in `Student` model
3. Update `StudentManager` component to handle new field
4. Add new placeholder in `BulletinEditor::updatedSelectedStudentId()`

#### Add School Data:
1. Create `schools` table and `School` model
2. Add foreign key `school_id` to students table
3. Load school relationship in `BulletinEditor`
4. Update params array with `'school' => $student->school->name`

## Benefits of Database Approach

✅ **No API Required** - Data stored locally in MySQL
✅ **Fast Performance** - No network requests
✅ **Offline Capable** - Works without internet
✅ **Full Control** - Manage all data through Laravel
✅ **Relational Data** - Can join with other tables (schools, classes, etc.)
✅ **Laravel Ecosystem** - Use migrations, seeders, factories, relationships

## Routes

| URL | Purpose |
|-----|---------|
| `/students` | Manage students (CRUD) |
| `/bulletin/create` | Create new bulletin |
| `/bulletin/{id}/edit` | Edit existing bulletin |
| `/bulletins` | List all bulletins |

## Troubleshooting

**Students not showing in dropdown?**
- Run: `php artisan db:seed` to create sample data
- Check: `Student::count()` in tinker

**Placeholders not updating?**
- Check browser console for JavaScript errors
- Verify `bulletin-livewire.js` is loaded
- Ensure student selection triggers event

**Parse errors in Blade?**
- Placeholders in Blade use `{{ }}` but in canvas text use `{{ }}` literally
- JavaScript concatenates strings to avoid Blade parsing: `'{' + '{'`
