/**
 * UIManager2 - User Interface Management
 * Handles toolbar, sidebar, property panels, and all UI interactions
 */
class UIManager2 {
    constructor(editor) {
        this.editor = editor;
        this.textControls = document.getElementById('text-controls');
        this.sharpsControls = document.getElementById('sharps-controls');
        this.tableControls = document.getElementById('tableEditControls');
        
        this.init();
    }
    
    init() {
        this.bindSideTabs();
        this.bindToolbar();
        this.bindPropertyPanels();
        this.bindPositionControls();
        this.bindResizeControls();
        this.bindZoomControls();
        this.setupSelectionListener();
        this.bindDragDrop();
    }
    
    // ========== SIDE TABS ==========
    
    bindSideTabs() {
        const tabsContainer = document.getElementById('tabs');
        const tabContents = document.querySelectorAll('.tab_content .tab');
        
        if (!tabsContainer || tabContents.length === 0) return;
        
        tabsContainer.addEventListener('click', (e) => {
            const li = e.target.closest('li');
            if (!li || !tabsContainer.contains(li) || li.id === 'guideBtn') return;
            
            const tabs = Array.from(tabsContainer.querySelectorAll('li'));
            tabs.forEach(t => t.classList.remove('active'));
            li.classList.add('active');
            
            const targetId = li.id + '_content';
            tabContents.forEach(content => {
                const active = content.id === targetId;
                content.classList.toggle('active', active);
                content.style.display = active ? 'block' : 'none';
            });
        });
        
        // Activate first tab
        const first = tabsContainer.querySelector('li.active') || tabsContainer.querySelector('li');
        if (first && first.id !== 'guideBtn') first.click();
    }
    
    // ========== TOOLBAR ==========
    
    bindToolbar() {
        // Save button
        document.getElementById('saveProjectBtn')?.addEventListener('click', () => {
            this.editor.exportManager.saveProject();
        });
        
        // Download buttons
        document.getElementById('downloadPagePngBtn')?.addEventListener('click', () => {
            this.editor.exportManager.downloadPNG();
        });
        
        document.getElementById('downloadPagePdfBtn')?.addEventListener('click', () => {
            this.editor.exportManager.showPdfModal();
        });
        
        // Delete button
        document.getElementById('deleteBtn')?.addEventListener('click', () => {
            this.editor.removeSelectedElements();
        });
        
        // Duplicate button
        document.getElementById('duplicateBtn')?.addEventListener('click', () => {
            this.editor.duplicateSelectedElements();
        });
        
        // Lock button
        document.getElementById('lockBtn')?.addEventListener('click', () => {
            this.editor.toggleLock();
        });
    }
    
    // ========== PROPERTY PANELS ==========
    
    bindPropertyPanels() {
        // Text properties
        this.bindTextProperties();
        
        // Shape properties
        this.bindShapeProperties();
    }
    
    bindTextProperties() {
        // Font family
        document.getElementById('fontFamily')?.addEventListener('change', (e) => {
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('text')) {
                    el.fontFamily(e.target.value);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Font size
        document.getElementById('fontSize')?.addEventListener('change', (e) => {
            const size = parseInt(e.target.value);
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('text')) {
                    el.fontSize(size);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Font color
        document.getElementById('fontColor')?.addEventListener('change', (e) => {
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('text')) {
                    el.fill(e.target.value);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Bold
        document.getElementById('boldBtn')?.addEventListener('click', () => {
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('text')) {
                    const style = el.fontStyle() || '';
                    if (style.includes('bold')) {
                        el.fontStyle(style.replace('bold', '').trim());
                    } else {
                        el.fontStyle((style + ' bold').trim());
                    }
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Italic
        document.getElementById('italicBtn')?.addEventListener('click', () => {
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('text')) {
                    const style = el.fontStyle() || '';
                    if (style.includes('italic')) {
                        el.fontStyle(style.replace('italic', '').trim());
                    } else {
                        el.fontStyle((style + ' italic').trim());
                    }
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Underline
        document.getElementById('underlineBtn')?.addEventListener('click', () => {
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('text')) {
                    const decoration = el.textDecoration() || '';
                    if (decoration.includes('underline')) {
                        el.textDecoration(decoration.replace('underline', '').trim());
                    } else {
                        el.textDecoration((decoration + ' underline').trim());
                    }
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Alignment
        ['alignLeft', 'alignCenter', 'alignRight'].forEach(id => {
            document.getElementById(id)?.addEventListener('click', () => {
                const align = id.replace('align', '').toLowerCase();
                const selected = this.editor.getSelectedElements();
                selected.forEach(el => {
                    if (el.hasName('text')) {
                        el.align(align);
                    }
                });
                this.editor.layers.main.batchDraw();
                this.editor.historyManager.saveState();
            });
        });
    }
    
    bindShapeProperties() {
        // Width
        document.getElementById('sharpswidth')?.addEventListener('change', (e) => {
            const width = parseInt(e.target.value);
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('shape')) {
                    el.width(width);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Height
        document.getElementById('sharpsheight')?.addEventListener('change', (e) => {
            const height = parseInt(e.target.value);
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('shape')) {
                    el.height(height);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Fill color
        document.getElementById('sharpsFill')?.addEventListener('change', (e) => {
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('shape')) {
                    el.fill(e.target.value);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Stroke color
        document.getElementById('sharpsStroke')?.addEventListener('change', (e) => {
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('shape')) {
                    el.stroke(e.target.value);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
        
        // Stroke width
        document.getElementById('sharpsStrokeWidth')?.addEventListener('change', (e) => {
            const width = parseInt(e.target.value);
            const selected = this.editor.getSelectedElements();
            selected.forEach(el => {
                if (el.hasName('shape')) {
                    el.strokeWidth(width);
                }
            });
            this.editor.layers.main.batchDraw();
            this.editor.historyManager.saveState();
        });
    }
    
    // ========== POSITION CONTROLS ==========
    
    bindPositionControls() {
        document.getElementById('bringToFrontBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.editor.bringToFront();
        });
        
        document.getElementById('sendToBackBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.editor.sendToBack();
        });
        
        document.getElementById('bringForwardBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.editor.bringForward();
        });
        
        document.getElementById('sendBackwardBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.editor.sendBackward();
        });
    }
    
    // ========== RESIZE CONTROLS ==========
    
    bindResizeControls() {
        // Apply custom size
        document.getElementById('applyCustomSize')?.addEventListener('click', () => {
            const width = parseInt(document.getElementById('customWidth')?.value) || 794;
            const height = parseInt(document.getElementById('customHeight')?.value) || 1123;
            this.editor.resize(width, height);
        });
        
        // Preset size buttons
        document.querySelectorAll('.resize-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const width = parseInt(btn.dataset.width);
                const height = parseInt(btn.dataset.height);
                if (width && height) {
                    this.editor.resize(width, height);
                    
                    // Update inputs
                    const widthInput = document.getElementById('customWidth');
                    const heightInput = document.getElementById('customHeight');
                    if (widthInput) widthInput.value = width;
                    if (heightInput) heightInput.value = height;
                }
            });
        });
        
        // Background color
        document.getElementById('applyBgColor')?.addEventListener('click', () => {
            const color = document.getElementById('bgColor')?.value || '#ffffff';
            this.editor.setBackgroundColor(color);
        });
    }
    
    // ========== ZOOM CONTROLS ==========
    
    bindZoomControls() {
        document.getElementById('zoomIn')?.addEventListener('click', () => {
            this.editor.zoomIn();
            this.updateZoomDisplay();
        });
        
        document.getElementById('zoomOut')?.addEventListener('click', () => {
            this.editor.zoomOut();
            this.updateZoomDisplay();
        });
        
        document.getElementById('zoomReset')?.addEventListener('click', () => {
            this.editor.zoomReset();
            this.updateZoomDisplay();
        });
        
        document.getElementById('zoomFit')?.addEventListener('click', () => {
            this.editor.fitToScreen();
            this.updateZoomDisplay();
        });
        
        // Zoom slider
        document.getElementById('zoomSlider')?.addEventListener('input', (e) => {
            const zoom = parseInt(e.target.value) / 100;
            this.editor.setZoom(zoom);
            this.updateZoomDisplay();
        });
    }
    
    updateZoomDisplay() {
        const zoomPercent = Math.round(this.editor.zoom * 100);
        const zoomDisplay = document.getElementById('zoomValue');
        if (zoomDisplay) {
            zoomDisplay.textContent = `${zoomPercent}%`;
        }
        
        const zoomSlider = document.getElementById('zoomSlider');
        if (zoomSlider) {
            zoomSlider.value = zoomPercent;
        }
    }
    
    // ========== SELECTION LISTENER ==========
    
    setupSelectionListener() {
        this.editor.on('selection:change', ({ elements }) => {
            this.updateControlsVisibility(elements);
            this.updatePropertyValues(elements);
        });
    }
    
    updateControlsVisibility(elements) {
        // Hide all control panels first
        if (this.textControls) this.textControls.style.display = 'none';
        if (this.sharpsControls) this.sharpsControls.style.display = 'none';
        if (this.tableControls) this.tableControls.style.display = 'none';
        
        if (elements.length === 0) return;
        
        const element = elements[0];
        
        // Show appropriate controls
        if (element.hasName('text')) {
            if (this.textControls) this.textControls.style.display = 'block';
        } else if (element.hasName('shape')) {
            if (this.sharpsControls) this.sharpsControls.style.display = 'block';
        } else if (element.hasName('table')) {
            if (this.tableControls) this.tableControls.style.display = 'block';
        } else if (element.hasName('image')) {
            if (this.sharpsControls) this.sharpsControls.style.display = 'block';
        }
    }
    
    updatePropertyValues(elements) {
        if (elements.length === 0) return;
        
        const element = elements[0];
        
        // Update text properties
        if (element.hasName('text')) {
            const fontFamily = document.getElementById('fontFamily');
            const fontSize = document.getElementById('fontSize');
            const fontColor = document.getElementById('fontColor');
            
            if (fontFamily) fontFamily.value = element.fontFamily() || 'Arial';
            if (fontSize) fontSize.value = element.fontSize() || 24;
            if (fontColor) fontColor.value = element.fill() || '#000000';
        }
        
        // Update shape properties
        if (element.hasName('shape')) {
            const widthInput = document.getElementById('sharpswidth');
            const heightInput = document.getElementById('sharpsheight');
            const fillInput = document.getElementById('sharpsFill');
            const strokeInput = document.getElementById('sharpsStroke');
            const strokeWidthInput = document.getElementById('sharpsStrokeWidth');
            
            if (widthInput) widthInput.value = element.width ? Math.round(element.width()) : '';
            if (heightInput) heightInput.value = element.height ? Math.round(element.height()) : '';
            if (fillInput) fillInput.value = element.fill() || '#000000';
            if (strokeInput) strokeInput.value = element.stroke() || '#000000';
            if (strokeWidthInput) strokeWidthInput.value = element.strokeWidth() || 1;
        }
    }
    
    // ========== DRAG AND DROP ==========
    
    bindDragDrop() {
        // Make palette items draggable
        document.querySelectorAll('[draggable="true"]').forEach(el => {
            el.addEventListener('dragstart', (e) => {
                const type = el.dataset.shape || el.dataset.tool || el.id || 'text';
                e.dataTransfer.setData('element-type', type);
                e.dataTransfer.effectAllowed = 'copy';
            });
        });
        
        const container = document.getElementById('konva_container');
        if (!container) return;
        
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
        });
        
        container.addEventListener('drop', (e) => {
            e.preventDefault();
            
            const type = e.dataTransfer.getData('element-type');
            if (!type) return;
            
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / this.editor.zoom;
            const y = (e.clientY - rect.top) / this.editor.zoom;
            
            // Create element at drop position
            this.editor.elementManager.createElement(type, { x, y });
        });
    }
    
    // ========== UTILITY METHODS ==========
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} notification`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 100000;
            min-width: 250px;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    showConfirmDialog(message, onConfirm, onCancel) {
        const result = confirm(message);
        if (result && onConfirm) {
            onConfirm();
        } else if (!result && onCancel) {
            onCancel();
        }
        return result;
    }
    
    showPromptDialog(message, defaultValue = '') {
        return prompt(message, defaultValue);
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UIManager2;
}
