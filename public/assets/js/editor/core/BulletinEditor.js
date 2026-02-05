/**
 * BulletinEditor - Main Editor Class
 * Complete Konva.js bulletin editor with all features
 * @version 2.0.0
 */
class BulletinEditor {
    constructor(containerId, options = {}) {
        this.containerId = containerId;
        this.options = {
            width: options.width || 794,  // A4 width at 96 DPI
            height: options.height || 1123, // A4 height at 96 DPI
            backgroundColor: options.backgroundColor || '#ffffff',
            ...options
        };
        
        // Core components
        this.stage = null;
        this.layers = {
            background: null,
            main: null,
            overlay: null
        };
        this.transformer = null;
        
        // Managers
        this.historyManager = null;
        this.elementManager = null;
        this.selectionManager = null;
        this.tableManager = null;
        this.imageManager = null;
        this.effectsManager = null;
        this.exportManager = null;
        this.uiManager = null;
        this.shortcutManager = null;
        
        // State
        this.selectedElements = [];
        this.clipboard = null;
        this.isLocked = false;
        this.zoom = 1;
        this.currentPage = 0;
        this.pages = [];
        
        // Dynamic data bindings
        this.dynamicFields = new Map();
        
        // Initialize
        this.init();
    }
    
    init() {
        this.createStage();
        this.createLayers();
        this.createTransformer();
        this.initManagers();
        this.bindGlobalEvents();
        this.loadFromStorage();
        
        // Expose globally for compatibility
        window.bulletinEditor = this;
        window.stage = this.stage;
        
        console.log('BulletinEditor initialized successfully');
    }
    
    createStage() {
        const container = document.getElementById(this.containerId);
        if (!container) {
            throw new Error(`Container #${this.containerId} not found`);
        }
        
        this.stage = new Konva.Stage({
            container: this.containerId,
            width: this.options.width,
            height: this.options.height
        });
    }
    
    createLayers() {
        // Background layer (for background color/image)
        this.layers.background = new Konva.Layer({ name: 'background' });
        
        // Main layer (for all elements)
        this.layers.main = new Konva.Layer({ name: 'main' });
        
        // Overlay layer (for guides, selection rectangle, etc.)
        this.layers.overlay = new Konva.Layer({ name: 'overlay' });
        
        // Add layers to stage
        this.stage.add(this.layers.background);
        this.stage.add(this.layers.main);
        this.stage.add(this.layers.overlay);
        
        // Create background rect
        this.backgroundRect = new Konva.Rect({
            x: 0,
            y: 0,
            width: this.options.width,
            height: this.options.height,
            fill: this.options.backgroundColor,
            name: 'background-rect',
            listening: false
        });
        this.layers.background.add(this.backgroundRect);
        
        // Create selection rectangle
        this.selectionRect = new Konva.Rect({
            fill: 'rgba(0, 123, 255, 0.2)',
            stroke: '#007bff',
            strokeWidth: 1,
            visible: false,
            name: 'selection-rect'
        });
        this.layers.overlay.add(this.selectionRect);
    }
    
    createTransformer() {
        this.transformer = new Konva.Transformer({
            nodes: [],
            keepRatio: false,
            rotateEnabled: true,
            enabledAnchors: [
                'top-left', 'top-center', 'top-right',
                'middle-left', 'middle-right',
                'bottom-left', 'bottom-center', 'bottom-right'
            ],
            boundBoxFunc: (oldBox, newBox) => {
                // Minimum size
                if (newBox.width < 5 || newBox.height < 5) {
                    return oldBox;
                }
                return newBox;
            }
        });
        this.layers.main.add(this.transformer);
    }
    
    initManagers() {
        // Initialize all managers
        this.historyManager = new HistoryManager(this);
        this.elementManager = new ElementManager2(this);
        this.selectionManager = new SelectionManager2(this);
        this.tableManager = new TableManager(this);
        this.imageManager = new ImageManager(this);
        this.effectsManager = new EffectsManager(this);
        this.exportManager = new ExportManager2(this);
        this.uiManager = new UIManager2(this);
        this.shortcutManager = new ShortcutManager2(this);
    }
    
    bindGlobalEvents() {
        // Stage click - deselect when clicking on empty area
        this.stage.on('click tap', (e) => {
            if (e.target === this.stage) {
                this.deselectAll();
            }
        });
        
        // Mouse selection rectangle
        let selecting = false;
        let x1, y1, x2, y2;
        
        this.stage.on('mousedown touchstart', (e) => {
            if (e.target !== this.stage) return;
            
            selecting = true;
            const pos = this.stage.getPointerPosition();
            x1 = pos.x;
            y1 = pos.y;
            x2 = pos.x;
            y2 = pos.y;
            
            this.selectionRect.setAttrs({
                x: x1,
                y: y1,
                width: 0,
                height: 0,
                visible: true
            });
        });
        
        this.stage.on('mousemove touchmove', (e) => {
            if (!selecting) return;
            
            const pos = this.stage.getPointerPosition();
            x2 = pos.x;
            y2 = pos.y;
            
            this.selectionRect.setAttrs({
                x: Math.min(x1, x2),
                y: Math.min(y1, y2),
                width: Math.abs(x2 - x1),
                height: Math.abs(y2 - y1)
            });
            
            this.layers.overlay.batchDraw();
        });
        
        this.stage.on('mouseup touchend', () => {
            if (!selecting) return;
            selecting = false;
            
            // Find all elements in selection rectangle
            const box = this.selectionRect.getClientRect();
            const elements = this.layers.main.find('.element').filter(el => {
                return Konva.Util.haveIntersection(box, el.getClientRect());
            });
            
            if (elements.length > 0) {
                this.selectElements(elements);
            }
            
            this.selectionRect.visible(false);
            this.layers.overlay.batchDraw();
        });
        
        // Window resize
        window.addEventListener('resize', () => this.handleResize());
    }
    
    // ========== SELECTION METHODS ==========
    
    selectElement(element) {
        if (!element || this.isLocked) return;
        
        this.selectedElements = [element];
        this.transformer.nodes([element]);
        this.layers.main.batchDraw();
        
        this.emit('selection:change', { elements: this.selectedElements });
    }
    
    selectElements(elements) {
        if (!elements || elements.length === 0 || this.isLocked) return;
        
        this.selectedElements = [...elements];
        this.transformer.nodes(elements);
        this.layers.main.batchDraw();
        
        this.emit('selection:change', { elements: this.selectedElements });
    }
    
    deselectAll() {
        this.selectedElements = [];
        this.transformer.nodes([]);
        this.layers.main.batchDraw();
        
        this.emit('selection:change', { elements: [] });
    }
    
    getSelectedElements() {
        return this.selectedElements;
    }
    
    // ========== ELEMENT METHODS ==========
    
    addElement(element) {
        element.addName('element');
        this.layers.main.add(element);
        this.historyManager.saveState();
        this.layers.main.batchDraw();
        
        this.emit('element:add', { element });
        return element;
    }
    
    removeElement(element) {
        if (!element) return;
        
        element.destroy();
        this.historyManager.saveState();
        this.layers.main.batchDraw();
        
        this.emit('element:remove', { element });
    }
    
    removeSelectedElements() {
        this.selectedElements.forEach(el => el.destroy());
        this.deselectAll();
        this.historyManager.saveState();
        this.layers.main.batchDraw();
    }
    
    duplicateElement(element) {
        const clone = element.clone();
        clone.x(clone.x() + 20);
        clone.y(clone.y() + 20);
        
        // Re-add name and make draggable
        clone.addName('element');
        clone.draggable(true);
        
        this.addElement(clone);
        this.selectElement(clone);
        
        return clone;
    }
    
    duplicateSelectedElements() {
        const newElements = [];
        this.selectedElements.forEach(el => {
            const clone = this.duplicateElement(el);
            newElements.push(clone);
        });
        this.selectElements(newElements);
    }
    
    // ========== LAYER ORDER METHODS ==========
    
    bringToFront(element) {
        element = element || this.selectedElements[0];
        if (!element) return;
        
        element.moveToTop();
        this.transformer.moveToTop();
        this.historyManager.saveState();
        this.layers.main.batchDraw();
    }
    
    sendToBack(element) {
        element = element || this.selectedElements[0];
        if (!element) return;
        
        element.moveToBottom();
        this.historyManager.saveState();
        this.layers.main.batchDraw();
    }
    
    bringForward(element) {
        element = element || this.selectedElements[0];
        if (!element) return;
        
        element.moveUp();
        this.historyManager.saveState();
        this.layers.main.batchDraw();
    }
    
    sendBackward(element) {
        element = element || this.selectedElements[0];
        if (!element) return;
        
        element.moveDown();
        this.historyManager.saveState();
        this.layers.main.batchDraw();
    }
    
    // ========== LOCK/UNLOCK METHODS ==========
    
    lockElement(element) {
        element = element || this.selectedElements[0];
        if (!element) return;
        
        element.draggable(false);
        element.setAttr('locked', true);
        this.deselectAll();
        this.layers.main.batchDraw();
    }
    
    unlockElement(element) {
        if (!element) return;
        
        element.draggable(true);
        element.setAttr('locked', false);
        this.layers.main.batchDraw();
    }
    
    toggleLock(element) {
        element = element || this.selectedElements[0];
        if (!element) return;
        
        if (element.getAttr('locked')) {
            this.unlockElement(element);
        } else {
            this.lockElement(element);
        }
    }
    
    // ========== CLIPBOARD METHODS ==========
    
    copy() {
        if (this.selectedElements.length === 0) return;
        
        this.clipboard = this.selectedElements.map(el => el.clone());
        this.emit('clipboard:copy', { count: this.clipboard.length });
    }
    
    cut() {
        this.copy();
        this.removeSelectedElements();
        this.emit('clipboard:cut', { count: this.clipboard ? this.clipboard.length : 0 });
    }
    
    paste() {
        if (!this.clipboard || this.clipboard.length === 0) return;
        
        const newElements = [];
        this.clipboard.forEach(el => {
            const clone = el.clone();
            clone.x(clone.x() + 20);
            clone.y(clone.y() + 20);
            clone.addName('element');
            clone.draggable(true);
            this.layers.main.add(clone);
            newElements.push(clone);
        });
        
        this.historyManager.saveState();
        this.selectElements(newElements);
        this.layers.main.batchDraw();
        
        this.emit('clipboard:paste', { count: newElements.length });
    }
    
    // ========== ZOOM METHODS ==========
    
    setZoom(scale) {
        this.zoom = scale;
        this.stage.scale({ x: scale, y: scale });
        this.stage.batchDraw();
        
        this.emit('zoom:change', { zoom: scale });
    }
    
    zoomIn() {
        this.setZoom(Math.min(this.zoom + 0.1, 3));
    }
    
    zoomOut() {
        this.setZoom(Math.max(this.zoom - 0.1, 0.1));
    }
    
    zoomReset() {
        this.setZoom(1);
    }
    
    fitToScreen() {
        const container = document.getElementById(this.containerId);
        const containerWidth = container.parentElement.clientWidth;
        const containerHeight = container.parentElement.clientHeight;
        
        const scaleX = containerWidth / this.options.width;
        const scaleY = containerHeight / this.options.height;
        const scale = Math.min(scaleX, scaleY, 1) * 0.9;
        
        this.setZoom(scale);
    }
    
    // ========== BACKGROUND METHODS ==========
    
    setBackgroundColor(color) {
        this.backgroundRect.fill(color);
        this.options.backgroundColor = color;
        this.layers.background.batchDraw();
        this.historyManager.saveState();
    }
    
    setBackgroundImage(imageUrl) {
        const imageObj = new Image();
        imageObj.crossOrigin = 'anonymous';
        imageObj.onload = () => {
            // Remove existing background image
            const existingBgImage = this.layers.background.findOne('.background-image');
            if (existingBgImage) {
                existingBgImage.destroy();
            }
            
            const bgImage = new Konva.Image({
                x: 0,
                y: 0,
                image: imageObj,
                width: this.options.width,
                height: this.options.height,
                name: 'background-image',
                listening: false
            });
            
            this.layers.background.add(bgImage);
            bgImage.moveToTop();
            this.layers.background.batchDraw();
            this.historyManager.saveState();
        };
        imageObj.src = imageUrl;
    }
    
    removeBackgroundImage() {
        const bgImage = this.layers.background.findOne('.background-image');
        if (bgImage) {
            bgImage.destroy();
            this.layers.background.batchDraw();
            this.historyManager.saveState();
        }
    }
    
    // ========== RESIZE METHODS ==========
    
    resize(width, height) {
        this.options.width = width;
        this.options.height = height;
        
        this.stage.width(width);
        this.stage.height(height);
        
        this.backgroundRect.width(width);
        this.backgroundRect.height(height);
        
        // Resize background image if exists
        const bgImage = this.layers.background.findOne('.background-image');
        if (bgImage) {
            bgImage.width(width);
            bgImage.height(height);
        }
        
        this.stage.batchDraw();
        this.emit('canvas:resize', { width, height });
    }
    
    handleResize() {
        // Fit to container while maintaining aspect ratio
        this.fitToScreen();
    }
    
    // ========== DYNAMIC DATA METHODS ==========
    
    registerDynamicField(fieldName, element) {
        this.dynamicFields.set(fieldName, element);
    }
    
    setDynamicData(data) {
        Object.entries(data).forEach(([key, value]) => {
            const element = this.dynamicFields.get(key);
            if (element && element.hasName('text')) {
                element.text(value);
            }
        });
        this.layers.main.batchDraw();
    }
    
    // ========== SAVE/LOAD METHODS ==========
    
    toJSON() {
        return {
            version: '2.0.0',
            options: this.options,
            stage: this.stage.toJSON(),
            dynamicFields: Array.from(this.dynamicFields.entries())
        };
    }
    
    fromJSON(json) {
        try {
            const data = typeof json === 'string' ? JSON.parse(json) : json;
            
            // Clear current stage
            this.layers.main.destroyChildren();
            this.createTransformer();
            
            // Load stage data
            if (data.stage) {
                const stageData = typeof data.stage === 'string' ? JSON.parse(data.stage) : data.stage;
                
                // Recreate elements
                if (stageData.children) {
                    stageData.children.forEach(layerData => {
                        if (layerData.attrs && layerData.attrs.name === 'main') {
                            this.loadLayerChildren(layerData.children || []);
                        }
                    });
                }
            }
            
            // Restore dynamic fields
            if (data.dynamicFields) {
                data.dynamicFields.forEach(([key, elementId]) => {
                    const element = this.stage.findOne(`#${elementId}`);
                    if (element) {
                        this.dynamicFields.set(key, element);
                    }
                });
            }
            
            this.layers.main.batchDraw();
            this.emit('project:load', { success: true });
            
        } catch (error) {
            console.error('Error loading project:', error);
            this.emit('project:load', { success: false, error });
        }
    }
    
    loadLayerChildren(children) {
        children.forEach(nodeData => {
            if (!nodeData || nodeData.className === 'Transformer') return;
            
            const node = Konva.Node.create(nodeData);
            if (node) {
                node.draggable(true);
                node.addName('element');
                this.layers.main.add(node);
            }
        });
    }
    
    saveToStorage() {
        try {
            localStorage.setItem('bulletinEditor_project', JSON.stringify(this.toJSON()));
            this.emit('project:save', { success: true, storage: 'local' });
        } catch (error) {
            console.error('Error saving to storage:', error);
        }
    }
    
    loadFromStorage() {
        try {
            const saved = localStorage.getItem('bulletinEditor_project');
            if (saved) {
                // Auto-load disabled by default for fresh start
                // this.fromJSON(saved);
            }
        } catch (error) {
            console.error('Error loading from storage:', error);
        }
    }
    
    // ========== EVENT SYSTEM ==========
    
    emit(eventName, data = {}) {
        const event = new CustomEvent(`editor:${eventName}`, { detail: data });
        document.dispatchEvent(event);
    }
    
    on(eventName, callback) {
        document.addEventListener(`editor:${eventName}`, (e) => callback(e.detail));
    }
    
    // ========== UTILITY METHODS ==========
    
    getLayer() {
        return this.layers.main;
    }
    
    getStage() {
        return this.stage;
    }
    
    getTransformer() {
        return this.transformer;
    }
    
    redraw() {
        this.stage.batchDraw();
    }
    
    destroy() {
        this.stage.destroy();
        window.bulletinEditor = null;
        window.stage = null;
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BulletinEditor;
}
