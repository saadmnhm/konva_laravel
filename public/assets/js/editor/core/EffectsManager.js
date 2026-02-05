/**
 * EffectsManager - Visual effects and transformations
 * Handles shadows, blur, filters, and visual effects
 */
class EffectsManager {
    constructor(editor) {
        this.editor = editor;
        this.layer = editor.layers.main;
        
        this.bindUI();
    }
    
    bindUI() {
        // Effects dropdown items
        document.getElementById('flipHorizontal')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.flipHorizontal();
        });
        
        document.getElementById('flipVertical')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.flipVertical();
        });
        
        document.getElementById('applyShadow')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleShadow();
        });
        
        document.getElementById('applyBlur')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleBlur();
        });
        
        // Fit to page
        document.getElementById('fitToPage')?.addEventListener('click', () => {
            this.fitSelectedToPage();
        });
    }
    
    // ========== FLIP EFFECTS ==========
    
    flipHorizontal(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentScaleX = element.scaleX();
        element.scaleX(-currentScaleX);
        
        // Adjust offset for proper flipping
        if (element.offsetX() === 0) {
            element.offsetX(element.width());
        } else {
            element.offsetX(0);
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    flipVertical(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentScaleY = element.scaleY();
        element.scaleY(-currentScaleY);
        
        // Adjust offset for proper flipping
        if (element.offsetY() === 0) {
            element.offsetY(element.height ? element.height() : 0);
        } else {
            element.offsetY(0);
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== SHADOW EFFECTS ==========
    
    addShadow(element, options = {}) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const defaults = {
            color: options.color || 'rgba(0, 0, 0, 0.5)',
            blur: options.blur || 10,
            offsetX: options.offsetX || 5,
            offsetY: options.offsetY || 5,
            opacity: options.opacity || 0.5
        };
        
        element.shadowColor(defaults.color);
        element.shadowBlur(defaults.blur);
        element.shadowOffsetX(defaults.offsetX);
        element.shadowOffsetY(defaults.offsetY);
        element.shadowOpacity(defaults.opacity);
        element.shadowEnabled(true);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    removeShadow(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        element.shadowEnabled(false);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    toggleShadow(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        if (element.shadowEnabled()) {
            this.removeShadow(element);
        } else {
            this.addShadow(element);
        }
    }
    
    updateShadow(element, property, value) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        switch (property) {
            case 'color':
                element.shadowColor(value);
                break;
            case 'blur':
                element.shadowBlur(value);
                break;
            case 'offsetX':
                element.shadowOffsetX(value);
                break;
            case 'offsetY':
                element.shadowOffsetY(value);
                break;
            case 'opacity':
                element.shadowOpacity(value);
                break;
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== BLUR EFFECTS ==========
    
    addBlur(element, radius = 5) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        // Add blur filter
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.Blur)) {
            element.filters([...currentFilters, Konva.Filters.Blur]);
        }
        
        element.blurRadius(radius);
        element.cache();
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    removeBlur(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        element.filters(currentFilters.filter(f => f !== Konva.Filters.Blur));
        element.blurRadius(0);
        
        if (element.filters().length === 0) {
            element.clearCache();
        } else {
            element.cache();
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    toggleBlur(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (currentFilters.includes(Konva.Filters.Blur)) {
            this.removeBlur(element);
        } else {
            this.addBlur(element);
        }
    }
    
    // ========== COLOR FILTERS ==========
    
    applyGrayscale(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.Grayscale)) {
            element.filters([...currentFilters, Konva.Filters.Grayscale]);
        }
        
        element.cache();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    applySepia(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.Sepia)) {
            element.filters([...currentFilters, Konva.Filters.Sepia]);
        }
        
        element.cache();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    applyInvert(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.Invert)) {
            element.filters([...currentFilters, Konva.Filters.Invert]);
        }
        
        element.cache();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    setBrightness(element, value) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.Brighten)) {
            element.filters([...currentFilters, Konva.Filters.Brighten]);
        }
        
        element.brightness(value); // -1 to 1
        element.cache();
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    setContrast(element, value) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.Contrast)) {
            element.filters([...currentFilters, Konva.Filters.Contrast]);
        }
        
        element.contrast(value); // -100 to 100
        element.cache();
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    setSaturation(element, value) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.HSL)) {
            element.filters([...currentFilters, Konva.Filters.HSL]);
        }
        
        element.saturation(value); // -1 to 1
        element.cache();
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    setHue(element, value) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentFilters = element.filters() || [];
        if (!currentFilters.includes(Konva.Filters.HSL)) {
            element.filters([...currentFilters, Konva.Filters.HSL]);
        }
        
        element.hue(value); // 0 to 360
        element.cache();
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    clearFilters(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        element.filters([]);
        element.clearCache();
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== OPACITY ==========
    
    setOpacity(element, value) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        element.opacity(value); // 0 to 1
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== STROKE/BORDER ==========
    
    setStroke(element, color, width = 2) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        element.stroke(color);
        element.strokeWidth(width);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    removeStroke(element) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        element.stroke(null);
        element.strokeWidth(0);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== CORNER RADIUS ==========
    
    setCornerRadius(element, radius) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element || element.className !== 'Rect') return;
        
        element.cornerRadius(radius);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== FIT TO PAGE ==========
    
    fitSelectedToPage() {
        const element = this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const stage = this.editor.stage;
        const padding = 20;
        
        // Calculate scale to fit
        const maxWidth = stage.width() - padding * 2;
        const maxHeight = stage.height() - padding * 2;
        
        let elementWidth, elementHeight;
        
        if (element.className === 'Image' || element.className === 'Rect') {
            elementWidth = element.width() * element.scaleX();
            elementHeight = element.height() * element.scaleY();
        } else if (element.className === 'Circle') {
            elementWidth = element.radius() * 2 * element.scaleX();
            elementHeight = element.radius() * 2 * element.scaleY();
        } else {
            elementWidth = element.width();
            elementHeight = element.height();
        }
        
        const scaleX = maxWidth / elementWidth;
        const scaleY = maxHeight / elementHeight;
        const scale = Math.min(scaleX, scaleY);
        
        // Apply scale
        element.scaleX(element.scaleX() * scale);
        element.scaleY(element.scaleY() * scale);
        
        // Center
        if (element.className === 'Circle') {
            element.x(stage.width() / 2);
            element.y(stage.height() / 2);
        } else {
            const newWidth = element.width() * element.scaleX();
            const newHeight = element.height() * element.scaleY();
            element.x((stage.width() - newWidth) / 2);
            element.y((stage.height() - newHeight) / 2);
        }
        
        this.editor.transformer.forceUpdate();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== ROTATION ==========
    
    rotate(element, degrees = 90) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        const currentRotation = element.rotation() || 0;
        element.rotation(currentRotation + degrees);
        
        this.editor.transformer.forceUpdate();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    setRotation(element, degrees) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        element.rotation(degrees);
        
        this.editor.transformer.forceUpdate();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== SKEW ==========
    
    setSkew(element, skewX = 0, skewY = 0) {
        element = element || this.editor.getSelectedElements()[0];
        if (!element) return;
        
        element.skewX(skewX);
        element.skewY(skewY);
        
        this.editor.transformer.forceUpdate();
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EffectsManager;
}
