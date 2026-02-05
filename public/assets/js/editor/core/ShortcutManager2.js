/**
 * ShortcutManager2 - Keyboard shortcuts
 * Handles all keyboard shortcuts for the editor
 */
class ShortcutManager2 {
    constructor(editor) {
        this.editor = editor;
        this.shortcuts = new Map();
        
        this.registerDefaultShortcuts();
        this.bindKeyboardEvents();
    }
    
    registerDefaultShortcuts() {
        // Undo/Redo
        this.register('ctrl+z', () => this.editor.historyManager.undo(), 'Undo');
        this.register('ctrl+y', () => this.editor.historyManager.redo(), 'Redo');
        this.register('ctrl+shift+z', () => this.editor.historyManager.redo(), 'Redo');
        
        // Clipboard
        this.register('ctrl+c', () => this.editor.copy(), 'Copy');
        this.register('ctrl+x', () => this.editor.cut(), 'Cut');
        this.register('ctrl+v', () => this.editor.paste(), 'Paste');
        
        // Selection
        this.register('ctrl+a', () => this.editor.selectionManager.selectAll(), 'Select All');
        this.register('escape', () => this.editor.deselectAll(), 'Deselect');
        
        // Delete
        this.register('delete', () => this.editor.removeSelectedElements(), 'Delete');
        this.register('backspace', () => this.editor.removeSelectedElements(), 'Delete');
        
        // Duplicate
        this.register('ctrl+d', () => this.editor.duplicateSelectedElements(), 'Duplicate');
        
        // Save
        this.register('ctrl+s', () => {
            this.editor.exportManager.saveProject();
        }, 'Save');
        
        // Layer order
        this.register('ctrl+]', () => this.editor.bringForward(), 'Bring Forward');
        this.register('ctrl+[', () => this.editor.sendBackward(), 'Send Backward');
        this.register('ctrl+shift+]', () => this.editor.bringToFront(), 'Bring to Front');
        this.register('ctrl+shift+[', () => this.editor.sendToBack(), 'Send to Back');
        
        // Zoom
        this.register('ctrl+=', () => this.editor.zoomIn(), 'Zoom In');
        this.register('ctrl+-', () => this.editor.zoomOut(), 'Zoom Out');
        this.register('ctrl+0', () => this.editor.zoomReset(), 'Zoom Reset');
        
        // Group/Ungroup
        this.register('ctrl+g', () => this.editor.selectionManager.groupSelected(), 'Group');
        this.register('ctrl+shift+g', () => this.editor.selectionManager.ungroupSelected(), 'Ungroup');
        
        // Lock
        this.register('ctrl+l', () => this.editor.toggleLock(), 'Lock/Unlock');
        
        // Arrow key movement
        this.register('arrowleft', () => this.moveSelected(-1, 0), 'Move Left');
        this.register('arrowright', () => this.moveSelected(1, 0), 'Move Right');
        this.register('arrowup', () => this.moveSelected(0, -1), 'Move Up');
        this.register('arrowdown', () => this.moveSelected(0, 1), 'Move Down');
        
        // Shift + Arrow for larger movements
        this.register('shift+arrowleft', () => this.moveSelected(-10, 0), 'Move Left 10px');
        this.register('shift+arrowright', () => this.moveSelected(10, 0), 'Move Right 10px');
        this.register('shift+arrowup', () => this.moveSelected(0, -10), 'Move Up 10px');
        this.register('shift+arrowdown', () => this.moveSelected(0, 10), 'Move Down 10px');
    }
    
    register(shortcut, callback, description = '') {
        this.shortcuts.set(shortcut.toLowerCase(), {
            callback,
            description
        });
    }
    
    unregister(shortcut) {
        this.shortcuts.delete(shortcut.toLowerCase());
    }
    
    bindKeyboardEvents() {
        document.addEventListener('keydown', (e) => {
            // Don't trigger shortcuts when typing in input fields
            if (this.isInputElement(e.target)) {
                return;
            }
            
            const shortcut = this.getShortcutString(e);
            const handler = this.shortcuts.get(shortcut);
            
            if (handler) {
                e.preventDefault();
                handler.callback();
            }
        });
    }
    
    isInputElement(element) {
        const tagName = element.tagName.toLowerCase();
        return tagName === 'input' || 
               tagName === 'textarea' || 
               tagName === 'select' || 
               element.contentEditable === 'true';
    }
    
    getShortcutString(e) {
        const parts = [];
        
        if (e.ctrlKey || e.metaKey) parts.push('ctrl');
        if (e.shiftKey) parts.push('shift');
        if (e.altKey) parts.push('alt');
        
        // Get the key
        let key = e.key.toLowerCase();
        
        // Normalize key names
        if (key === ' ') key = 'space';
        if (key === '+') key = '='; // Normalize plus key
        
        // Don't add modifier keys themselves
        if (!['control', 'shift', 'alt', 'meta'].includes(key)) {
            parts.push(key);
        }
        
        return parts.join('+');
    }
    
    moveSelected(dx, dy) {
        const selected = this.editor.getSelectedElements();
        if (selected.length === 0) return;
        
        selected.forEach(el => {
            el.x(el.x() + dx);
            el.y(el.y() + dy);
        });
        
        this.editor.layers.main.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    getShortcutsList() {
        const list = [];
        this.shortcuts.forEach((value, key) => {
            list.push({
                shortcut: key,
                description: value.description
            });
        });
        return list;
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShortcutManager2;
}
