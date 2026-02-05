/**
 * ImageManager - Image upload and manipulation
 * Handles image upload, cropping, filters, and positioning
 */
class ImageManager {
    constructor(editor) {
        this.editor = editor;
        this.layer = editor.layers.main;
        
        this.bindUI();
    }
    
    bindUI() {
        // Photo upload button
        document.getElementById('uploadPhotoBtn')?.addEventListener('click', () => {
            const input = document.getElementById('photoUpload');
            if (input && input.files[0]) {
                this.uploadImage(input.files[0]);
            }
        });
        
        // Background image upload
        document.getElementById('uploadBackgroundBtn')?.addEventListener('click', () => {
            const input = document.getElementById('photoUploadBackground');
            if (input && input.files[0]) {
                this.setBackgroundImage(input.files[0]);
            }
        });
        
        // Remove background
        document.getElementById('removeBackgroundBtn')?.addEventListener('click', () => {
            this.editor.removeBackgroundImage();
        });
        
        // Drag and drop on input
        const photoInput = document.getElementById('photoUpload');
        if (photoInput) {
            photoInput.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    this.uploadImage(e.target.files[0]);
                }
            });
        }
        
        // Drag and drop images on canvas
        this.setupCanvasDrop();
    }
    
    setupCanvasDrop() {
        const container = document.getElementById('konva_container');
        if (!container) return;
        
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
        });
        
        container.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                if (file.type.startsWith('image/')) {
                    const rect = container.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / this.editor.zoom;
                    const y = (e.clientY - rect.top) / this.editor.zoom;
                    
                    this.uploadImage(file, { x, y });
                }
            }
        });
    }
    
    // ========== IMAGE UPLOAD ==========
    
    uploadImage(file, position = {}) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject(new Error('Invalid file type'));
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = (e) => {
                this.createImageFromUrl(e.target.result, position)
                    .then(resolve)
                    .catch(reject);
            };
            
            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };
            
            reader.readAsDataURL(file);
        });
    }
    
    createImageFromUrl(url, position = {}) {
        return new Promise((resolve, reject) => {
            const imageObj = new Image();
            imageObj.crossOrigin = 'anonymous';
            
            imageObj.onload = () => {
                const stage = this.editor.stage;
                
                // Calculate size to fit within canvas while maintaining aspect ratio
                let width = imageObj.width;
                let height = imageObj.height;
                const maxWidth = stage.width() * 0.8;
                const maxHeight = stage.height() * 0.8;
                
                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width *= ratio;
                    height *= ratio;
                }
                
                // Position
                const x = position.x !== undefined ? position.x : stage.width() / 2;
                const y = position.y !== undefined ? position.y : stage.height() / 2;
                
                // Create Konva image
                const konvaImage = new Konva.Image({
                    x: x - width / 2,
                    y: y - height / 2,
                    image: imageObj,
                    width,
                    height,
                    draggable: true,
                    name: 'element image'
                });
                
                // Store original src for saving/loading
                konvaImage.setAttr('imageSrc', url);
                
                // Setup events
                this.setupImageEvents(konvaImage);
                
                // Add to editor
                this.editor.addElement(konvaImage);
                this.editor.selectElement(konvaImage);
                
                resolve(konvaImage);
            };
            
            imageObj.onerror = () => {
                reject(new Error('Failed to load image'));
            };
            
            imageObj.src = url;
        });
    }
    
    // ========== BACKGROUND IMAGE ==========
    
    setBackgroundImage(file) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject(new Error('Invalid file type'));
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = (e) => {
                this.editor.setBackgroundImage(e.target.result);
                resolve();
            };
            
            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };
            
            reader.readAsDataURL(file);
        });
    }
    
    // ========== IMAGE EVENTS ==========
    
    setupImageEvents(imageNode) {
        // Click to select
        imageNode.on('click tap', (e) => {
            e.cancelBubble = true;
            
            const metaPressed = e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey;
            
            if (metaPressed) {
                const currentNodes = this.editor.transformer.nodes();
                if (currentNodes.includes(imageNode)) {
                    const newNodes = currentNodes.filter(n => n !== imageNode);
                    this.editor.selectElements(newNodes);
                } else {
                    this.editor.selectElements([...currentNodes, imageNode]);
                }
            } else {
                this.editor.selectElement(imageNode);
            }
        });
        
        // Cursor styling
        imageNode.on('mouseenter', () => {
            document.body.style.cursor = 'move';
        });
        
        imageNode.on('mouseleave', () => {
            document.body.style.cursor = 'default';
        });
        
        // Drag end
        imageNode.on('dragend', () => {
            this.editor.historyManager.saveState();
        });
        
        // Transform end
        imageNode.on('transformend', () => {
            this.editor.historyManager.saveState();
        });
    }
    
    // ========== IMAGE FILTERS ==========
    
    applyFilter(imageNode, filterType, options = {}) {
        if (!imageNode || imageNode.className !== 'Image') return;
        
        switch (filterType) {
            case 'grayscale':
                imageNode.filters([Konva.Filters.Grayscale]);
                break;
                
            case 'blur':
                imageNode.filters([Konva.Filters.Blur]);
                imageNode.blurRadius(options.radius || 10);
                break;
                
            case 'brighten':
                imageNode.filters([Konva.Filters.Brighten]);
                imageNode.brightness(options.brightness || 0.2);
                break;
                
            case 'contrast':
                imageNode.filters([Konva.Filters.Contrast]);
                imageNode.contrast(options.contrast || 30);
                break;
                
            case 'sepia':
                imageNode.filters([Konva.Filters.Sepia]);
                break;
                
            case 'invert':
                imageNode.filters([Konva.Filters.Invert]);
                break;
                
            case 'pixelate':
                imageNode.filters([Konva.Filters.Pixelate]);
                imageNode.pixelSize(options.pixelSize || 10);
                break;
                
            case 'none':
                imageNode.filters([]);
                break;
        }
        
        // Need to cache for filters to work
        imageNode.cache();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    removeFilters(imageNode) {
        if (!imageNode || imageNode.className !== 'Image') return;
        
        imageNode.filters([]);
        imageNode.clearCache();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== IMAGE CROPPING ==========
    
    startCrop(imageNode) {
        if (!imageNode || imageNode.className !== 'Image') return;
        
        // Create crop overlay
        const cropGroup = new Konva.Group({
            name: 'crop-group'
        });
        
        // Dimmed overlay
        const overlay = new Konva.Rect({
            x: 0,
            y: 0,
            width: this.editor.stage.width(),
            height: this.editor.stage.height(),
            fill: 'rgba(0, 0, 0, 0.5)',
            name: 'crop-overlay'
        });
        
        // Crop rectangle
        const cropRect = new Konva.Rect({
            x: imageNode.x(),
            y: imageNode.y(),
            width: imageNode.width() * imageNode.scaleX(),
            height: imageNode.height() * imageNode.scaleY(),
            stroke: '#ffffff',
            strokeWidth: 2,
            dash: [5, 5],
            draggable: true,
            name: 'crop-rect'
        });
        
        // Create transformer for crop rectangle
        const cropTransformer = new Konva.Transformer({
            nodes: [cropRect],
            enabledAnchors: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
            rotateEnabled: false,
            borderStroke: '#ffffff'
        });
        
        cropGroup.add(overlay);
        cropGroup.add(cropRect);
        cropGroup.add(cropTransformer);
        
        this.editor.layers.overlay.add(cropGroup);
        this.editor.layers.overlay.batchDraw();
        
        // Store reference for applying crop
        this.currentCrop = {
            imageNode,
            cropRect,
            cropGroup
        };
        
        return cropGroup;
    }
    
    applyCrop() {
        if (!this.currentCrop) return;
        
        const { imageNode, cropRect, cropGroup } = this.currentCrop;
        
        // Calculate crop region relative to image
        const imageX = imageNode.x();
        const imageY = imageNode.y();
        const scaleX = imageNode.scaleX();
        const scaleY = imageNode.scaleY();
        
        const cropX = (cropRect.x() - imageX) / scaleX;
        const cropY = (cropRect.y() - imageY) / scaleY;
        const cropWidth = cropRect.width() / scaleX;
        const cropHeight = cropRect.height() / scaleY;
        
        // Apply crop
        imageNode.crop({
            x: Math.max(0, cropX),
            y: Math.max(0, cropY),
            width: cropWidth,
            height: cropHeight
        });
        
        // Adjust position
        imageNode.x(cropRect.x());
        imageNode.y(cropRect.y());
        imageNode.width(cropWidth);
        imageNode.height(cropHeight);
        imageNode.scaleX(scaleX);
        imageNode.scaleY(scaleY);
        
        // Cleanup
        cropGroup.destroy();
        this.currentCrop = null;
        
        this.layer.batchDraw();
        this.editor.layers.overlay.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    cancelCrop() {
        if (!this.currentCrop) return;
        
        this.currentCrop.cropGroup.destroy();
        this.currentCrop = null;
        
        this.editor.layers.overlay.batchDraw();
    }
    
    // ========== IMAGE MANIPULATION ==========
    
    flipHorizontal(imageNode) {
        imageNode = imageNode || this.editor.getSelectedElements()[0];
        if (!imageNode) return;
        
        imageNode.scaleX(imageNode.scaleX() * -1);
        imageNode.offsetX(imageNode.offsetX() === 0 ? imageNode.width() : 0);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    flipVertical(imageNode) {
        imageNode = imageNode || this.editor.getSelectedElements()[0];
        if (!imageNode) return;
        
        imageNode.scaleY(imageNode.scaleY() * -1);
        imageNode.offsetY(imageNode.offsetY() === 0 ? imageNode.height() : 0);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    rotate(imageNode, degrees = 90) {
        imageNode = imageNode || this.editor.getSelectedElements()[0];
        if (!imageNode) return;
        
        const currentRotation = imageNode.rotation() || 0;
        imageNode.rotation(currentRotation + degrees);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    setOpacity(imageNode, opacity) {
        imageNode = imageNode || this.editor.getSelectedElements()[0];
        if (!imageNode) return;
        
        imageNode.opacity(opacity);
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== UTILITY METHODS ==========
    
    getAllImages() {
        return this.layer.find('.image');
    }
    
    loadImageFromUrl(url, position = {}) {
        return this.createImageFromUrl(url, position);
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ImageManager;
}
