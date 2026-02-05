# 🎨 BoTi Konva - Dynamic Bulletin Designer with Template System

A powerful Laravel + Livewire + Konva.js application for creating dynamic bulletins with template support and bulk PDF export.

## ✨ Features

### 🎯 Core Features
- **Visual Canvas Editor** - Drag, resize, rotate text, shapes, and images
- **Template System** - Create reusable bulletin templates with placeholders
- **Dynamic Data Rendering** - Replace placeholders with student data automatically
- **Bulk Export** - Generate multiple PDFs for all students at once
- **PDF Export** - Export individual bulletins as high-quality PDFs
- **Image Export** - Export bulletins as PNG images

### 🎨 Editor Tools
- Add Text with custom fonts, sizes, and colors
- Add Shapes (rectangles, circles)
- Add Images (upload or URL)
- Move, resize, and rotate elements
- Delete selected elements
- Clear canvas
- Set background color

### 📋 Template & Placeholder System
- Create templates with dynamic placeholders: `{{name}}`, `{{class}}`, `{{average}}`, `{{year}}`
- Preview templates with real student data
- Switch between students to see live rendering
- Save as template for bulk export

### 📊 Student Data Management
- Store student information (name, class, average, year)
- Factory seeder for generating sample data
- Link students with bulletin templates

### 📤 Export Options
1. **Single Export** - Export one bulletin as PDF/Image
2. **Bulk Export** - Generate PDFs for multiple students from one template
3. **ZIP Download** - Download all exported PDFs in a single ZIP file

## 🗄️ Database Structure

### Tables

#### `bulletins`
- id, title, description, width, height
- background_color, background_image
- canvas_data (JSON - Konva stage)
- thumbnail, is_template, user_id
- timestamps

#### `students`
- id, name, class, average, year
- timestamps

## 🚀 Setup Instructions

### Prerequisites
- PHP 8.2+, Composer, Node.js & NPM, MySQL/MariaDB

### Installation

1. **Install Dependencies**
```bash
composer install
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env
php artisan key:generate
```

3. **Database**
```bash
php artisan migrate:fresh --seed
```
Creates 50 sample students

4. **Build Assets**
```bash
npm run build
```

5. **Start Server**
```bash
php artisan serve
```

Visit: `http://localhost:8000`

## 📖 Usage Guide

### Creating a Template
1. Go to **Create New Bulletin**
2. Design bulletin using editor tools
3. Add placeholder texts ({{name}}, {{class}}, etc.)
4. Check "**Save as Template**"
5. Click **Save**

### Bulk Export
1. Click "**Bulk Export**" on template
2. Select students
3. Click "**Export Selected to ZIP**"
4. Download ZIP with all PDFs

## 🔧 Key Technologies
- **Backend**: Laravel 11 + Livewire 3
- **Frontend**: Konva.js + Tailwind CSS
- **PDF**: barryvdh/laravel-dompdf

## 📦 Project Structure
```
app/
├── Http/Livewire/
│   ├── BulletinEditor.php (Main editor)
│   ├── BulletinList.php (List view)
│   └── BulkExport.php (Bulk export)
├── Models/
│   ├── Bulletin.php
│   └── Student.php
resources/
├── js/
│   └── bulletin-editor.js (Konva editor class)
├── views/
│   ├── livewire/
│   │   ├── bulletin-editor.blade.php
│   │   ├── bulletin-list.blade.php
│   │   └── bulk-export.blade.php
│   └── pdf/
│       └── bulletin.blade.php
database/
├── migrations/
│   ├── create_bulletins_table.php
│   └── create_students_table.php
└── factories/
    └── StudentFactory.php
```

## 🎨 Customization

### Adding New Placeholder Fields
1. Add field to students migration
2. Update Student model fillable
3. Add button in editor view

## 📝 Routes
- `/bulletins` - List view
- `/bulletin/create` - Create new
- `/bulletin/{id}/edit` - Edit
- `/bulletin/{id}/bulk-export` - Bulk export

## 🐛 Troubleshooting

### Canvas Not Loading
- Rebuild assets: `npm run build`
- Check console for errors

### PDF Export Issues
- Install: `composer require barryvdh/laravel-dompdf`
- Check PHP memory limit

## 📄 License
MIT License

---
**Built with ❤️ using Laravel + Livewire + Konva.js**
