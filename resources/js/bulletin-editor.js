export class BulletinEditor {
    constructor(containerId, options = {}) {
        this.containerId = containerId;
        this.width = options.width || 800;
        this.height = options.height || 600;
        this.backgroundColor = options.backgroundColor || '#ffffff';
        
        this.stage = null;
        this.layer = null;
        this.transformer = null;
        this.selectedShape = null;
        
        this.init();
    }

    init() {
        this.stage = new Konva.Stage({
            container: this.containerId,
            width: this.width,
            height: this.height,
        });

        this.layer = new Konva.Layer();
        this.stage.add(this.layer);

        this.transformer = new Konva.Transformer({
            rotateEnabled: true,
            enabledAnchors: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
        });
        this.layer.add(this.transformer);

        const background = new Konva.Rect({
            x: 0,
            y: 0,
            width: this.width,
            height: this.height,
            fill: this.backgroundColor,
            listening: false,
        });
        this.layer.add(background);
        background.moveToBottom();

        this.backgroundRect = background;

        this.setupEventListeners();
    }

    setupEventListeners() {
        this.stage.on('click', (e) => {
            if (e.target === this.stage || e.target.getClassName() === 'Rect') {
                this.transformer.nodes([]);
                this.selectedShape = null;
            }
        });
    }

    addText(text = 'Double-click to edit', options = {}) {
        const textNode = new Konva.Text({
            x: options.x || 50,
            y: options.y || 50,
            text: text,
            fontSize: options.fontSize || 24,
            fontFamily: options.fontFamily || 'Arial',
            fill: options.fill || '#000000',
            draggable: true,
            placeholder: options.placeholder || null,
        });

        textNode.on('click', () => {
            this.selectShape(textNode);
        });

        textNode.on('dblclick', () => {
            this.editText(textNode);
        });

        this.layer.add(textNode);
        this.layer.draw();
        return textNode;
    }

    addImage(src, options = {}) {
        const imageObj = new Image();
        imageObj.onload = () => {
            const image = new Konva.Image({
                x: options.x || 100,
                y: options.y || 100,
                image: imageObj,
                width: options.width || imageObj.width,
                height: options.height || imageObj.height,
                draggable: true,
            });

            image.on('click', () => {
                this.selectShape(image);
            });

            this.layer.add(image);
            this.layer.draw();
        };
        imageObj.src = src;
    }

    addRect(options = {}) {
        const rect = new Konva.Rect({
            x: options.x || 150,
            y: options.y || 150,
            width: options.width || 100,
            height: options.height || 100,
            fill: options.fill || '#00D2FF',
            stroke: options.stroke || '#000000',
            strokeWidth: options.strokeWidth || 2,
            draggable: true,
        });

        rect.on('click', () => {
            this.selectShape(rect);
        });

        this.layer.add(rect);
        this.layer.draw();
        return rect;
    }

    addCircle(options = {}) {
        const circle = new Konva.Circle({
            x: options.x || 200,
            y: options.y || 200,
            radius: options.radius || 50,
            fill: options.fill || '#89b717',
            stroke: options.stroke || '#000000',
            strokeWidth: options.strokeWidth || 2,
            draggable: true,
        });

        circle.on('click', () => {
            this.selectShape(circle);
        });

        this.layer.add(circle);
        this.layer.draw();
        return circle;
    }

    addTable(options = {}) {
        const rows = options.rows || 3;
        const cols = options.cols || 3;
        const cellWidth = options.cellWidth || 120;
        const cellHeight = options.cellHeight || 40;

        const group = new Konva.Group({
            x: options.x || 100,
            y: options.y || 100,
            draggable: true,
        });

        const tableWidth = cols * cellWidth;
        const tableHeight = rows * cellHeight;

        const border = new Konva.Rect({
            x: 0,
            y: 0,
            width: tableWidth,
            height: tableHeight,
            stroke: options.stroke || '#111111',
            strokeWidth: options.strokeWidth || 1,
            fill: 'transparent',
        });
        group.add(border);

        for (let r = 1; r < rows; r += 1) {
            group.add(new Konva.Line({
                points: [0, r * cellHeight, tableWidth, r * cellHeight],
                stroke: options.stroke || '#111111',
                strokeWidth: options.strokeWidth || 1,
            }));
        }

        for (let c = 1; c < cols; c += 1) {
            group.add(new Konva.Line({
                points: [c * cellWidth, 0, c * cellWidth, tableHeight],
                stroke: options.stroke || '#111111',
                strokeWidth: options.strokeWidth || 1,
            }));
        }

        group.on('click', () => {
            this.selectShape(group);
        });

        this.layer.add(group);
        this.layer.draw();
        return group;
    }

    createFromTool(tool, position = {}) {
        const x = position.x ?? 100;
        const y = position.y ?? 100;

        if (tool === 'text') return this.addText('Double-click to edit', { x, y });
        if (tool === 'rect') return this.addRect({ x, y });
        if (tool === 'circle') return this.addCircle({ x, y });
        if (tool === 'table') return this.addTable({ x, y });

        if (tool.startsWith('placeholder:')) {
            const key = tool.split(':')[1];
            return this.addPlaceholderText(key, { x, y });
        }

        return null;
    }

    selectShape(shape) {
        this.selectedShape = shape;
        this.transformer.nodes([shape]);
        this.layer.draw();
    }

    deleteSelected() {
        if (this.selectedShape) {
            this.selectedShape.destroy();
            this.transformer.nodes([]);
            this.selectedShape = null;
            this.layer.draw();
        }
    }

    editText(textNode) {
        const textPosition = textNode.absolutePosition();
        const stageBox = this.stage.container().getBoundingClientRect();
        
        const textarea = document.createElement('textarea');
        document.body.appendChild(textarea);
        
        textarea.value = textNode.text();
        textarea.style.position = 'absolute';
        textarea.style.top = (stageBox.top + textPosition.y) + 'px';
        textarea.style.left = (stageBox.left + textPosition.x) + 'px';
        textarea.style.fontSize = textNode.fontSize() + 'px';
        textarea.style.fontFamily = textNode.fontFamily();
        textarea.style.border = '2px solid #0066cc';
        textarea.style.padding = '5px';
        textarea.style.background = 'white';
        textarea.style.zIndex = '1000';
        
        textarea.focus();
        
        const saveText = () => {
            textNode.text(textarea.value);
            this.layer.draw();
            document.body.removeChild(textarea);
        };
        
        textarea.addEventListener('blur', saveText);
        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                saveText();
            }
        });
    }

    exportJSON() {
        return this.stage.toJSON();
    }

    loadJSON(json) {
        const stage = Konva.Node.create(json, this.containerId);
        this.stage.destroy();
        this.stage = stage;
        this.layer = this.stage.children[0];
        this.backgroundRect = this.layer.findOne('Rect');
        this.setupEventListeners();
    }

    exportImage() {
        return this.stage.toDataURL({
            mimeType: 'image/png',
            quality: 1,
            pixelRatio: 2,
        });
    }

    clear() {
        this.layer.destroyChildren();
        this.init();
    }

    setBackgroundColor(color) {
        this.backgroundColor = color;
        const background = this.backgroundRect || this.layer.children[0];
        if (background) {
            background.fill(color);
            this.layer.draw();
        }
    }

    setPlaceholder(placeholderKey) {
        if (this.selectedShape && this.selectedShape.getClassName() === 'Text') {
            this.selectedShape.setAttr('placeholder', placeholderKey);
            this.selectedShape.text(`{{${placeholderKey}}}`);
            this.layer.draw();
        }
    }

    renderTemplate(studentData) {
        this.stage.find('Text').forEach(text => {
            const placeholder = text.getAttr('placeholder');
            if (placeholder && studentData[placeholder]) {
                text.text(studentData[placeholder].toString());
            }
        });
        this.layer.draw();
    }

    addPlaceholderText(placeholderKey, options = {}) {
        return this.addText(`{{${placeholderKey}}}`, {
            ...options,
            placeholder: placeholderKey
        });
    }
}

window.BulletinEditor = BulletinEditor;
