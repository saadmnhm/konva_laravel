/**
 * SelectionManager2 - Selection handling
 * Manages element selection, multi-select, and selection rectangle
 */
class SelectionManager2 {
    constructor(editor) {
        this.editor = editor;
        this.layer = editor.layers.main;
    }
    
    // Most selection logic is in the main BulletinEditor class
    // This manager provides additional selection utilities
    
    selectAll() {
        const elements = this.layer.find('.element');
        this.editor.selectElements(elements);
    }
    
    selectNone() {
        this.editor.deselectAll();
    }
    
    selectByType(type) {
        const elements = this.layer.find(`.${type}`);
        this.editor.selectElements(elements);
    }
    
    selectByName(name) {
        const elements = this.layer.find(`.${name}`);
        this.editor.selectElements(elements);
    }
    
    invertSelection() {
        const allElements = this.layer.find('.element');
        const currentSelection = this.editor.getSelectedElements();
        
        const inverted = allElements.filter(el => !currentSelection.includes(el));
        this.editor.selectElements(inverted);
    }
    
    getSelectionBounds() {
        const selected = this.editor.getSelectedElements();
        if (selected.length === 0) return null;
        
        let minX = Infinity, minY = Infinity;
        let maxX = -Infinity, maxY = -Infinity;
        
        selected.forEach(el => {
            const rect = el.getClientRect();
            minX = Math.min(minX, rect.x);
            minY = Math.min(minY, rect.y);
            maxX = Math.max(maxX, rect.x + rect.width);
            maxY = Math.max(maxY, rect.y + rect.height);
        });
        
        return {
            x: minX,
            y: minY,
            width: maxX - minX,
            height: maxY - minY
        };
    }
    
    // Group selected elements
    groupSelected() {
        const selected = this.editor.getSelectedElements();
        if (selected.length < 2) return null;
        
        const group = new Konva.Group({
            draggable: true,
            name: 'element group'
        });
        
        // Get bounds for positioning
        const bounds = this.getSelectionBounds();
        group.x(bounds.x);
        group.y(bounds.y);
        
        // Move elements to group
        selected.forEach(el => {
            const absPos = el.absolutePosition();
            el.moveTo(group);
            el.x(absPos.x - bounds.x);
            el.y(absPos.y - bounds.y);
        });
        
        this.layer.add(group);
        this.editor.deselectAll();
        this.editor.selectElement(group);
        this.editor.historyManager.saveState();
        
        return group;
    }
    
    // Ungroup selected group
    ungroupSelected() {
        const selected = this.editor.getSelectedElements()[0];
        if (!selected || selected.className !== 'Group') return;
        
        const groupPos = selected.absolutePosition();
        const children = selected.getChildren().slice();
        
        children.forEach(child => {
            const absPos = child.absolutePosition();
            child.moveTo(this.layer);
            child.absolutePosition(absPos);
        });
        
        selected.destroy();
        this.editor.selectElements(children);
        this.editor.historyManager.saveState();
    }
    
    // Align selected elements
    alignSelected(alignment) {
        const selected = this.editor.getSelectedElements();
        if (selected.length < 2) return;
        
        const bounds = this.getSelectionBounds();
        
        selected.forEach(el => {
            const rect = el.getClientRect();
            
            switch (alignment) {
                case 'left':
                    el.x(el.x() + (bounds.x - rect.x));
                    break;
                case 'center':
                    const centerX = bounds.x + bounds.width / 2;
                    el.x(el.x() + (centerX - (rect.x + rect.width / 2)));
                    break;
                case 'right':
                    el.x(el.x() + (bounds.x + bounds.width - (rect.x + rect.width)));
                    break;
                case 'top':
                    el.y(el.y() + (bounds.y - rect.y));
                    break;
                case 'middle':
                    const centerY = bounds.y + bounds.height / 2;
                    el.y(el.y() + (centerY - (rect.y + rect.height / 2)));
                    break;
                case 'bottom':
                    el.y(el.y() + (bounds.y + bounds.height - (rect.y + rect.height)));
                    break;
            }
        });
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // Distribute selected elements evenly
    distributeSelected(direction) {
        const selected = this.editor.getSelectedElements();
        if (selected.length < 3) return;
        
        // Sort by position
        const sorted = [...selected].sort((a, b) => {
            const rectA = a.getClientRect();
            const rectB = b.getClientRect();
            return direction === 'horizontal' 
                ? rectA.x - rectB.x 
                : rectA.y - rectB.y;
        });
        
        const bounds = this.getSelectionBounds();
        const totalElements = sorted.length;
        
        if (direction === 'horizontal') {
            // Calculate total width of elements
            let totalWidth = 0;
            sorted.forEach(el => {
                totalWidth += el.getClientRect().width;
            });
            
            const spacing = (bounds.width - totalWidth) / (totalElements - 1);
            let currentX = bounds.x;
            
            sorted.forEach(el => {
                const rect = el.getClientRect();
                el.x(el.x() + (currentX - rect.x));
                currentX += rect.width + spacing;
            });
        } else {
            // Calculate total height of elements
            let totalHeight = 0;
            sorted.forEach(el => {
                totalHeight += el.getClientRect().height;
            });
            
            const spacing = (bounds.height - totalHeight) / (totalElements - 1);
            let currentY = bounds.y;
            
            sorted.forEach(el => {
                const rect = el.getClientRect();
                el.y(el.y() + (currentY - rect.y));
                currentY += rect.height + spacing;
            });
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SelectionManager2;
}
