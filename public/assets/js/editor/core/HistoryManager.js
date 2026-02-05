/**
 * HistoryManager - Undo/Redo functionality
 * Manages state history for the editor
 */
class HistoryManager {
    constructor(editor) {
        this.editor = editor;
        this.history = [];
        this.currentIndex = -1;
        this.maxHistory = 50;
        this.isRestoring = false;
        
        // Save initial state
        setTimeout(() => this.saveState(), 100);
        
        // Bind UI buttons
        this.bindUI();
    }
    
    bindUI() {
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        
        if (undoBtn) {
            undoBtn.addEventListener('click', () => this.undo());
        }
        
        if (redoBtn) {
            redoBtn.addEventListener('click', () => this.redo());
        }
        
        // Update button states
        this.updateButtonStates();
    }
    
    saveState() {
        if (this.isRestoring) return;
        
        // Remove any future states if we're not at the end
        if (this.currentIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.currentIndex + 1);
        }
        
        // Get current state
        const state = this.getState();
        
        // Don't save if it's the same as current state
        if (this.history.length > 0) {
            const lastState = this.history[this.history.length - 1];
            if (JSON.stringify(lastState) === JSON.stringify(state)) {
                return;
            }
        }
        
        // Add new state
        this.history.push(state);
        this.currentIndex = this.history.length - 1;
        
        // Limit history size
        if (this.history.length > this.maxHistory) {
            this.history.shift();
            this.currentIndex--;
        }
        
        this.updateButtonStates();
        this.editor.emit('history:save', { index: this.currentIndex, total: this.history.length });
    }
    
    getState() {
        const layer = this.editor.layers.main;
        const elements = layer.find('.element');
        
        return elements.map(el => ({
            type: el.className,
            attrs: el.getAttrs(),
            id: el.id()
        }));
    }
    
    restoreState(state) {
        this.isRestoring = true;
        
        const layer = this.editor.layers.main;
        
        // Clear current elements
        layer.find('.element').forEach(el => el.destroy());
        
        // Recreate elements from state
        state.forEach(elData => {
            let element;
            
            switch (elData.type) {
                case 'Text':
                    element = new Konva.Text(elData.attrs);
                    break;
                case 'Rect':
                    element = new Konva.Rect(elData.attrs);
                    break;
                case 'Circle':
                    element = new Konva.Circle(elData.attrs);
                    break;
                case 'Ellipse':
                    element = new Konva.Ellipse(elData.attrs);
                    break;
                case 'Line':
                    element = new Konva.Line(elData.attrs);
                    break;
                case 'Arrow':
                    element = new Konva.Arrow(elData.attrs);
                    break;
                case 'Image':
                    element = new Konva.Image(elData.attrs);
                    // Reload image
                    if (elData.attrs.imageSrc) {
                        const img = new Image();
                        img.crossOrigin = 'anonymous';
                        img.onload = () => {
                            element.image(img);
                            layer.batchDraw();
                        };
                        img.src = elData.attrs.imageSrc;
                    }
                    break;
                case 'Group':
                    element = new Konva.Group(elData.attrs);
                    break;
                case 'RegularPolygon':
                    element = new Konva.RegularPolygon(elData.attrs);
                    break;
                case 'Star':
                    element = new Konva.Star(elData.attrs);
                    break;
                case 'Path':
                    element = new Konva.Path(elData.attrs);
                    break;
                default:
                    console.warn('Unknown element type:', elData.type);
                    return;
            }
            
            if (element) {
                element.addName('element');
                element.draggable(true);
                layer.add(element);
            }
        });
        
        // Ensure transformer is on top
        this.editor.transformer.moveToTop();
        this.editor.deselectAll();
        layer.batchDraw();
        
        this.isRestoring = false;
    }
    
    undo() {
        if (!this.canUndo()) return;
        
        this.currentIndex--;
        this.restoreState(this.history[this.currentIndex]);
        this.updateButtonStates();
        
        this.editor.emit('history:undo', { index: this.currentIndex });
    }
    
    redo() {
        if (!this.canRedo()) return;
        
        this.currentIndex++;
        this.restoreState(this.history[this.currentIndex]);
        this.updateButtonStates();
        
        this.editor.emit('history:redo', { index: this.currentIndex });
    }
    
    canUndo() {
        return this.currentIndex > 0;
    }
    
    canRedo() {
        return this.currentIndex < this.history.length - 1;
    }
    
    updateButtonStates() {
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        
        if (undoBtn) {
            undoBtn.disabled = !this.canUndo();
        }
        
        if (redoBtn) {
            redoBtn.disabled = !this.canRedo();
        }
    }
    
    clear() {
        this.history = [];
        this.currentIndex = -1;
        this.saveState();
    }
    
    getHistoryLength() {
        return this.history.length;
    }
    
    getCurrentIndex() {
        return this.currentIndex;
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HistoryManager;
}
