/**
 * BulletinEditor Bundle
 * Import this file to include all editor modules
 * 
 * Usage:
 * <script src="/assets/js/editor/bundle.js"></script>
 * <script>
 *   const editor = initBulletinEditor('konva_container', {
 *     width: 794,
 *     height: 1123,
 *     backgroundColor: '#ffffff'
 *   });
 * </script>
 */

// This file is just a reference for the scripts to include
// In production, use a bundler like webpack or vite

/*
Include these scripts in order:

1. Konva.js (CDN or local)
<script src="https://cdn.jsdelivr.net/npm/konva@9/konva.min.js"></script>

2. jsPDF for PDF export (optional)
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>

3. Core editor modules (in order):
<script src="/assets/js/editor/core/HistoryManager.js"></script>
<script src="/assets/js/editor/core/ElementManager2.js"></script>
<script src="/assets/js/editor/core/SelectionManager2.js"></script>
<script src="/assets/js/editor/core/TableManager.js"></script>
<script src="/assets/js/editor/core/ImageManager.js"></script>
<script src="/assets/js/editor/core/EffectsManager.js"></script>
<script src="/assets/js/editor/core/ExportManager2.js"></script>
<script src="/assets/js/editor/core/UIManager2.js"></script>
<script src="/assets/js/editor/core/ShortcutManager2.js"></script>
<script src="/assets/js/editor/core/BulletinEditor.js"></script>
<script src="/assets/js/editor/core/init.js"></script>

*/

console.log('BulletinEditor bundle loaded. Use initBulletinEditor() to create an editor instance.');
