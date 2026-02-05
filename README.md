# Bulletin Board - Laravel + Livewire + Konva.js

A dynamic bulletin/impression board editor built with Laravel, Livewire, MySQL, and Konva.js for creating, editing, and exporting visual content.

## 🚀 Features

- ✨ Interactive canvas editor with drag-and-drop
- 📝 Add and edit text elements
- 🔷 Add shapes (rectangles, circles)
- 🖼️ Image support
- 💾 Save and load bulletin designs
- 📄 Export to PDF
- 🖼️ Export to PNG image
- 📱 Responsive design with Tailwind CSS

## 🛠️ Tech Stack

- **Backend**: Laravel 11
- **Frontend**: Livewire 3 + Volt
- **Canvas**: Konva.js
- **Database**: MySQL
- **PDF Export**: DomPDF
- **Styling**: Tailwind CSS

## 📦 Installation & Setup

1. **Install PHP dependencies**:
   ```bash
   composer install
   ```

2. **Install Node dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   - Copy `.env.example` to `.env`
   - Set up your database credentials
   - Generate application key:
     ```bash
     php artisan key:generate
     ```

4. **Run migrations**:
   ```bash
   php artisan migrate
   ```

5. **Build assets**:
   ```bash
   npm run build
   # or for development with hot reload:
   npm run dev
   ```

6. **Start the server**:
   ```bash
   php artisan serve
   ```

7. **Access the application**:
   - Open your browser and navigate to: `http://localhost:8000`

## 📚 Usage

### Creating a New Bulletin
1. Click "Create New" button
2. Enter title and description
3. Set canvas dimensions and background color
4. Use toolbar buttons to add elements:
   - **Add Text**: Click to add text, double-click to edit
   - **Add Rectangle**: Add rectangular shapes
   - **Add Circle**: Add circular shapes
5. Drag elements to reposition
6. Click on elements to select and resize
7. Click "Save" to store your bulletin

### Editing Existing Bulletins
1. Navigate to "My Bulletins"
2. Click "Edit" on any bulletin
3. Make your changes
4. Save to update

### Exporting
1. Click "Export" on any bulletin
2. Choose your format:
   - **PNG**: Download as high-quality image
   - **PDF**: Download as PDF document

## 🗂️ Project Structure

```
app/
├── Http/Controllers/
│   └── BulletinController.php      # Handles PDF/Image exports
├── Models/
│   ├── Bulletin.php                # Main bulletin model
│   └── BulletinElement.php         # Individual canvas elements
resources/
├── js/
│   ├── app.js                      # Main JS entry point
│   ├── bootstrap.js                # Axios setup
│   └── bulletin-editor.js          # Konva.js canvas editor class
├── views/
│   ├── layouts/
│   │   └── app.blade.php           # Main layout
│   ├── components/
│   │   ├── ⚡bulletin-editor.blade.php  # Editor Livewire component
│   │   └── ⚡bulletin-list.blade.php    # List Livewire component
│   └── bulletins/
│       ├── pdf.blade.php           # PDF export template
│       └── export-image.blade.php  # Image export view
database/
└── migrations/
    ├── *_create_bulletins_table.php
    └── *_create_bulletin_elements_table.php
```

## 🎨 Canvas Editor API

The `BulletinEditor` class provides:

```javascript
// Initialize editor
const editor = new BulletinEditor('container-id', {
    width: 800,
    height: 600,
    backgroundColor: '#ffffff'
});

// Add elements
editor.addText('Hello World', { x: 50, y: 50, fontSize: 24 });
editor.addRect({ x: 100, y: 100, width: 150, height: 100 });
editor.addCircle({ x: 200, y: 200, radius: 50 });

// Export
const json = editor.exportJSON();      // Export as JSON
const image = editor.exportImage();    // Export as data URL

// Load saved data
editor.loadJSON(savedJson);
```

## 🔧 Configuration

### Database Schema

**Bulletins Table**:
- title, description
- width, height, background_color
- canvas_data (JSON)
- thumbnail
- user_id (optional)

**Bulletin Elements Table**:
- bulletin_id
- type (text, image, shape, etc.)
- properties (JSON - position, size, rotation)
- content, src
- z_index

## 🚧 Future Enhancements

- [ ] Image upload functionality
- [ ] More shape types (polygons, stars, lines)
- [ ] Layer management
- [ ] Undo/Redo functionality
- [ ] Templates system
- [ ] Collaboration features
- [ ] Advanced text formatting
- [ ] Grid and alignment tools

## 📝 License

This project is open-sourced software.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Built with ❤️ using Laravel, Livewire, and Konva.js**
