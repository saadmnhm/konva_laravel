/**
 * ElementManager2 - Element creation and management
 * Handles text, shapes, lines, and all basic elements
 */
class ElementManager2 {
    constructor(editor) {
        this.editor = editor;
        this.layer = editor.layers.main;
        
        // Default element properties
        this.defaults = {
            text: {
                text: 'Double-click to edit',
                fontSize: 24,
                fontFamily: 'Arial',
                fill: '#000000',
                draggable: true,
                name: 'element text'
            },
            heading: {
                text: 'Heading',
                fontSize: 36,
                fontFamily: 'Arial',
                fontStyle: 'bold',
                fill: '#000000',
                draggable: true,
                name: 'element text heading'
            },
            subheading: {
                text: 'Subheading',
                fontSize: 28,
                fontFamily: 'Arial',
                fill: '#333333',
                draggable: true,
                name: 'element text subheading'
            },
            bodyText: {
                text: 'Body text goes here. Click to edit.',
                fontSize: 16,
                fontFamily: 'Arial',
                fill: '#444444',
                draggable: true,
                name: 'element text body'
            },
            rectangle: {
                width: 150,
                height: 100,
                fill: '#3498db',
                stroke: '#2980b9',
                strokeWidth: 2,
                draggable: true,
                name: 'element shape rectangle'
            },
            circle: {
                radius: 50,
                fill: '#e74c3c',
                stroke: '#c0392b',
                strokeWidth: 2,
                draggable: true,
                name: 'element shape circle'
            },
            ellipse: {
                radiusX: 75,
                radiusY: 50,
                fill: '#9b59b6',
                stroke: '#8e44ad',
                strokeWidth: 2,
                draggable: true,
                name: 'element shape ellipse'
            },
            triangle: {
                sides: 3,
                radius: 60,
                fill: '#f39c12',
                stroke: '#d35400',
                strokeWidth: 2,
                draggable: true,
                name: 'element shape triangle'
            },
            line: {
                points: [0, 0, 100, 0],
                stroke: '#000000',
                strokeWidth: 3,
                lineCap: 'round',
                draggable: true,
                name: 'element shape line'
            },
            arrow: {
                points: [0, 0, 100, 0],
                stroke: '#000000',
                strokeWidth: 3,
                pointerLength: 10,
                pointerWidth: 10,
                fill: '#000000',
                draggable: true,
                name: 'element shape arrow'
            },
            star: {
                numPoints: 5,
                innerRadius: 30,
                outerRadius: 60,
                fill: '#f1c40f',
                stroke: '#f39c12',
                strokeWidth: 2,
                draggable: true,
                name: 'element shape star'
            }
        };
        
        // Expose globally for compatibility
        window.addElement = (type, options) => this.createElement(type, options);
        
        this.bindUI();
    }
    
    bindUI() {
        // Text buttons
        document.getElementById('add-heading')?.addEventListener('click', () => this.createHeading());
        document.getElementById('add-subheading')?.addEventListener('click', () => this.createSubheading());
        document.getElementById('add-body-text')?.addEventListener('click', () => this.createBodyText());
        
        // Shape buttons with drag support
        document.querySelectorAll('[data-shape]').forEach(btn => {
            btn.addEventListener('click', () => {
                const shape = btn.dataset.shape;
                this.createElement(shape);
            });
        });
        
        // Bind drag-and-drop
        this.bindDragDrop();
    }
    
    bindDragDrop() {
        const container = document.getElementById('konva_container');
        if (!container) return;
        
        // Allow drop on canvas
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
        });
        
        container.addEventListener('drop', (e) => {
            e.preventDefault();
            
            const type = e.dataTransfer.getData('element-type') || e.dataTransfer.getData('text/plain');
            if (!type) return;
            
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / this.editor.zoom;
            const y = (e.clientY - rect.top) / this.editor.zoom;
            
            this.createElement(type, { x, y });
        });
        
        // Make palette items draggable
        document.querySelectorAll('[draggable="true"]').forEach(el => {
            el.addEventListener('dragstart', (e) => {
                const type = el.dataset.shape || el.dataset.tool || el.dataset.text || 'text';
                e.dataTransfer.setData('element-type', type);
                e.dataTransfer.effectAllowed = 'copy';
            });
        });
    }
    
    // ========== CREATION METHODS ==========
    
    createElement(type, options = {}) {
        const stage = this.editor.stage;
        const defaults = this.defaults[type] || {};
        
        // Default position to center if not specified
        const x = options.x !== undefined ? options.x : stage.width() / 2;
        const y = options.y !== undefined ? options.y : stage.height() / 2;
        
        let element;
        
        switch (type) {
            case 'text':
            case 'heading':
            case 'subheading':
            case 'body':
            case 'bodyText':
                element = this.createTextElement(type, x, y, options);
                break;
                
            case 'rectangle':
            case 'rect':
                element = this.createRectangle(x, y, options);
                break;
                
            case 'circle':
                element = this.createCircle(x, y, options);
                break;
                
            case 'ellipse':
                element = this.createEllipse(x, y, options);
                break;
                
            case 'triangle':
                element = this.createTriangle(x, y, options);
                break;
                
            case 'line':
                element = this.createLine(x, y, options);
                break;
                
            case 'arrow':
                element = this.createArrow(x, y, options);
                break;
                
            case 'star':
                element = this.createStar(x, y, options);
                break;
                
            case 'polygon':
                element = this.createPolygon(x, y, options);
                break;
                
            default:
                console.warn('Unknown element type:', type);
                return null;
        }
        
        if (element) {
            this.setupElementEvents(element);
            this.editor.addElement(element);
            this.editor.selectElement(element);
        }
        
        return element;
    }
    
    createTextElement(type, x, y, options = {}) {
        const defaults = this.defaults[type] || this.defaults.text;
        
        const text = new Konva.Text({
            x,
            y,
            ...defaults,
            ...options
        });
        
        // Center offset
        text.offsetX(text.width() / 2);
        text.offsetY(text.height() / 2);
        
        // Setup text editing on double-click
        this.setupTextEditing(text);
        
        return text;
    }
    
    createHeading(x, y, options = {}) {
        return this.createTextElement('heading', 
            x || this.editor.stage.width() / 2, 
            y || 100, 
            options
        );
    }
    
    createSubheading(x, y, options = {}) {
        return this.createTextElement('subheading', 
            x || this.editor.stage.width() / 2, 
            y || 150, 
            options
        );
    }
    
    createBodyText(x, y, options = {}) {
        return this.createTextElement('bodyText', 
            x || this.editor.stage.width() / 2, 
            y || 200, 
            options
        );
    }
    
    createRectangle(x, y, options = {}) {
        const defaults = this.defaults.rectangle;
        
        return new Konva.Rect({
            x: x - defaults.width / 2,
            y: y - defaults.height / 2,
            ...defaults,
            ...options
        });
    }
    
    createCircle(x, y, options = {}) {
        return new Konva.Circle({
            x,
            y,
            ...this.defaults.circle,
            ...options
        });
    }
    
    createEllipse(x, y, options = {}) {
        return new Konva.Ellipse({
            x,
            y,
            ...this.defaults.ellipse,
            ...options
        });
    }
    
    createTriangle(x, y, options = {}) {
        return new Konva.RegularPolygon({
            x,
            y,
            ...this.defaults.triangle,
            ...options
        });
    }
    
    createLine(x, y, options = {}) {
        const line = new Konva.Line({
            x,
            y,
            ...this.defaults.line,
            ...options
        });
        
        return line;
    }
    
    createArrow(x, y, options = {}) {
        return new Konva.Arrow({
            x,
            y,
            ...this.defaults.arrow,
            ...options
        });
    }
    
    createStar(x, y, options = {}) {
        return new Konva.Star({
            x,
            y,
            ...this.defaults.star,
            ...options
        });
    }
    
    createPolygon(x, y, options = {}) {
        const sides = options.sides || 6;
        return new Konva.RegularPolygon({
            x,
            y,
            sides,
            radius: 60,
            fill: '#2ecc71',
            stroke: '#27ae60',
            strokeWidth: 2,
            draggable: true,
            name: 'element shape polygon',
            ...options
        });
    }
    
    // ========== TEXT EDITING ==========
    
    setupTextEditing(textNode) {
        textNode.on('dblclick dbltap', () => {
            this.editText(textNode);
        });
    }
    
    editText(textNode) {
        // Hide text node and transformer
        textNode.hide();
        this.editor.transformer.hide();
        
        // Get text position
        const textPosition = textNode.absolutePosition();
        const stageBox = this.editor.stage.container().getBoundingClientRect();
        const scale = this.editor.zoom;
        
        // Calculate textarea position
        const areaPosition = {
            x: stageBox.left + textPosition.x * scale,
            y: stageBox.top + textPosition.y * scale
        };
        
        // Create textarea
        const textarea = document.createElement('textarea');
        document.body.appendChild(textarea);
        
        textarea.value = textNode.text();
        textarea.style.cssText = `
            position: absolute;
            top: ${areaPosition.y - (textNode.height() * scale / 2)}px;
            left: ${areaPosition.x - (textNode.width() * scale / 2)}px;
            width: ${textNode.width() * scale}px;
            min-width: 100px;
            height: auto;
            font-size: ${textNode.fontSize() * scale}px;
            font-family: ${textNode.fontFamily()};
            font-style: ${textNode.fontStyle()};
            text-align: ${textNode.align()};
            color: ${textNode.fill()};
            border: 2px solid #007bff;
            border-radius: 4px;
            padding: 4px 8px;
            margin: 0;
            overflow: hidden;
            background: white;
            outline: none;
            resize: none;
            line-height: ${textNode.lineHeight()};
            z-index: 100000;
            transform-origin: left top;
        `;
        
        // Handle rotation
        if (textNode.rotation()) {
            textarea.style.transform = `rotateZ(${textNode.rotation()}deg)`;
        }
        
        // Auto-resize height
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
        
        textarea.focus();
        textarea.select();
        
        // Auto-resize on input
        const resizeTextarea = () => {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        };
        
        textarea.addEventListener('input', resizeTextarea);
        
        // Save and close
        const saveAndClose = () => {
            textNode.text(textarea.value);
            
            // Recalculate offset after text change
            textNode.offsetX(textNode.width() / 2);
            textNode.offsetY(textNode.height() / 2);
            
            document.body.removeChild(textarea);
            textNode.show();
            this.editor.transformer.show();
            this.editor.transformer.nodes([textNode]);
            this.layer.batchDraw();
            this.editor.historyManager.saveState();
            
            window.removeEventListener('click', handleOutsideClick);
            window.removeEventListener('touchstart', handleOutsideClick);
        };
        
        // Handle keyboard
        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                textarea.value = textNode.text(); // Revert
                saveAndClose();
            }
            if (e.key === 'Enter' && !e.shiftKey) {
                saveAndClose();
            }
        });
        
        // Handle outside click
        const handleOutsideClick = (e) => {
            if (e.target !== textarea) {
                saveAndClose();
            }
        };
        
        setTimeout(() => {
            window.addEventListener('click', handleOutsideClick);
            window.addEventListener('touchstart', handleOutsideClick);
        }, 100);
    }
    
    // ========== ELEMENT EVENTS ==========
    
    setupElementEvents(element) {
        // Click to select
        element.on('click tap', (e) => {
            e.cancelBubble = true;
            
            const metaPressed = e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey;
            
            if (metaPressed) {
                // Add to selection
                const currentNodes = this.editor.transformer.nodes();
                if (currentNodes.includes(element)) {
                    // Remove from selection
                    const newNodes = currentNodes.filter(n => n !== element);
                    this.editor.selectElements(newNodes);
                } else {
                    // Add to selection
                    this.editor.selectElements([...currentNodes, element]);
                }
            } else {
                this.editor.selectElement(element);
            }
        });
        
        // Cursor styling
        element.on('mouseenter', () => {
            if (!element.getAttr('locked')) {
                document.body.style.cursor = 'move';
            }
        });
        
        element.on('mouseleave', () => {
            document.body.style.cursor = 'default';
        });
        
        // Drag events
        element.on('dragend', () => {
            this.editor.historyManager.saveState();
        });
        
        // Transform events
        element.on('transformend', () => {
            this.editor.historyManager.saveState();
        });
        
        // Text specific: handle width on transform
        if (element.className === 'Text') {
            element.on('transform', () => {
                const scaleX = element.scaleX();
                element.width(element.width() * scaleX);
                element.scaleX(1);
            });
        }
    }
    
    // ========== PROPERTY METHODS ==========
    
    updateElementProperty(element, property, value) {
        if (!element) return;
        
        element.setAttr(property, value);
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    updateSelectedProperty(property, value) {
        const selected = this.editor.getSelectedElements();
        selected.forEach(el => {
            el.setAttr(property, value);
        });
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== UTILITY METHODS ==========
    
    getAllElements() {
        return this.layer.find('.element');
    }
    
    getElementByName(name) {
        return this.layer.findOne(`.${name}`);
    }
    
    getElementById(id) {
        return this.layer.findOne(`#${id}`);
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ElementManager2;
}
