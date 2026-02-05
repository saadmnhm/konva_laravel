/**
 * ExportManager2 - Save and Export functionality
 * Handles saving to server, local storage, PNG, PDF, and JSON export
 */
class ExportManager2 {
    constructor(editor) {
        this.editor = editor;
        
        this.bindUI();
    }
    
    bindUI() {
        // PDF export modal confirm
        document.getElementById('confirmPdfExport')?.addEventListener('click', () => {
            this.downloadPDF();
        });
    }
    
    // ========== SAVE TO SERVER ==========
    
    async saveProject() {
        try {
            const projectData = this.editor.toJSON();
            
            // Save to local storage as backup
            this.editor.saveToStorage();
            
            // If Livewire is available, save to server
            if (typeof Livewire !== 'undefined') {
                const component = Livewire.first();
                if (component) {
                    await component.call('saveProject', projectData);
                    this.showNotification('Project saved successfully!', 'success');
                    return true;
                }
            }
            
            // Fallback: just confirm local storage save
            this.showNotification('Project saved to browser storage', 'success');
            return true;
            
        } catch (error) {
            console.error('Save error:', error);
            this.showNotification('Failed to save project', 'danger');
            return false;
        }
    }
    
    // ========== LOAD FROM SERVER ==========
    
    async loadProject(projectId) {
        try {
            if (typeof Livewire !== 'undefined') {
                const component = Livewire.first();
                if (component) {
                    const projectData = await component.call('loadProject', projectId);
                    if (projectData) {
                        this.editor.fromJSON(projectData);
                        this.showNotification('Project loaded successfully!', 'success');
                        return true;
                    }
                }
            }
            
            // Fallback: load from local storage
            const saved = localStorage.getItem('bulletinEditor_project');
            if (saved) {
                this.editor.fromJSON(saved);
                this.showNotification('Project loaded from browser storage', 'success');
                return true;
            }
            
            return false;
            
        } catch (error) {
            console.error('Load error:', error);
            this.showNotification('Failed to load project', 'danger');
            return false;
        }
    }
    
    // ========== PNG EXPORT ==========
    
    downloadPNG(options = {}) {
        const stage = this.editor.stage;
        
        // Hide transformer for clean export
        this.editor.transformer.hide();
        this.editor.selectionRect.hide();
        
        // Get data URL
        const dataURL = stage.toDataURL({
            pixelRatio: options.pixelRatio || 2,
            mimeType: 'image/png',
            quality: 1
        });
        
        // Show transformer again
        this.editor.transformer.show();
        
        // Create download link
        const link = document.createElement('a');
        link.download = options.filename || `bulletin-${Date.now()}.png`;
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showNotification('PNG downloaded successfully!', 'success');
    }
    
    // ========== PDF EXPORT ==========
    
    showPdfModal() {
        const modal = document.getElementById('pdfExportModal');
        if (modal) {
            const bsModal = new bootstrap.Modal(modal);
            bsModal.show();
        } else {
            // Direct download if no modal
            this.downloadPDF();
        }
    }
    
    async downloadPDF(options = {}) {
        const stage = this.editor.stage;
        
        // Hide transformer for clean export
        this.editor.transformer.hide();
        this.editor.selectionRect.hide();
        
        // Get data URL
        const dataURL = stage.toDataURL({
            pixelRatio: options.pixelRatio || 2,
            mimeType: 'image/png',
            quality: 1
        });
        
        // Show transformer again
        this.editor.transformer.show();
        
        // Check for jsPDF
        if (typeof jspdf !== 'undefined' || typeof jsPDF !== 'undefined') {
            const { jsPDF } = jspdf || window;
            
            // Calculate dimensions
            const width = stage.width();
            const height = stage.height();
            const orientation = width > height ? 'l' : 'p';
            
            // Create PDF
            const pdf = new jsPDF({
                orientation,
                unit: 'px',
                format: [width, height]
            });
            
            // Add image
            pdf.addImage(dataURL, 'PNG', 0, 0, width, height);
            
            // Get filename
            const filename = document.getElementById('pdfFilename')?.value || `bulletin-${Date.now()}.pdf`;
            
            // Save
            pdf.save(filename);
            
            // Close modal
            const modal = document.getElementById('pdfExportModal');
            if (modal) {
                bootstrap.Modal.getInstance(modal)?.hide();
            }
            
            this.showNotification('PDF downloaded successfully!', 'success');
            
        } else {
            // Fallback: send to server for PDF generation
            this.sendToServerForPDF(dataURL, options);
        }
    }
    
    async sendToServerForPDF(imageDataURL, options = {}) {
        try {
            const response = await fetch('/api/export/pdf', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content
                },
                body: JSON.stringify({
                    image: imageDataURL,
                    width: this.editor.stage.width(),
                    height: this.editor.stage.height(),
                    filename: options.filename || 'bulletin.pdf'
                })
            });
            
            if (response.ok) {
                const blob = await response.blob();
                const url = URL.createObjectURL(blob);
                
                const link = document.createElement('a');
                link.download = options.filename || 'bulletin.pdf';
                link.href = url;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
                
                this.showNotification('PDF downloaded successfully!', 'success');
            } else {
                throw new Error('Server PDF generation failed');
            }
            
        } catch (error) {
            console.error('PDF export error:', error);
            this.showNotification('Failed to generate PDF', 'danger');
        }
    }
    
    // ========== JSON EXPORT ==========
    
    exportJSON(options = {}) {
        const projectData = this.editor.toJSON();
        const jsonString = JSON.stringify(projectData, null, 2);
        
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.download = options.filename || `bulletin-${Date.now()}.json`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        this.showNotification('JSON exported successfully!', 'success');
    }
    
    importJSON(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                try {
                    const projectData = JSON.parse(e.target.result);
                    this.editor.fromJSON(projectData);
                    this.showNotification('Project imported successfully!', 'success');
                    resolve(projectData);
                } catch (error) {
                    this.showNotification('Invalid JSON file', 'danger');
                    reject(error);
                }
            };
            
            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };
            
            reader.readAsText(file);
        });
    }
    
    // ========== TEMPLATE EXPORT ==========
    
    async saveAsTemplate(templateName) {
        try {
            const projectData = this.editor.toJSON();
            
            // Generate thumbnail
            const thumbnail = this.generateThumbnail();
            
            if (typeof Livewire !== 'undefined') {
                const component = Livewire.first();
                if (component) {
                    await component.call('saveTemplate', {
                        name: templateName,
                        data: projectData,
                        thumbnail
                    });
                    this.showNotification('Template saved successfully!', 'success');
                    return true;
                }
            }
            
            // Fallback: save to local storage
            const templates = JSON.parse(localStorage.getItem('bulletinEditor_templates') || '[]');
            templates.push({
                name: templateName,
                data: projectData,
                thumbnail,
                createdAt: new Date().toISOString()
            });
            localStorage.setItem('bulletinEditor_templates', JSON.stringify(templates));
            
            this.showNotification('Template saved to browser storage', 'success');
            return true;
            
        } catch (error) {
            console.error('Template save error:', error);
            this.showNotification('Failed to save template', 'danger');
            return false;
        }
    }
    
    generateThumbnail(width = 200, height = 280) {
        const stage = this.editor.stage;
        
        // Hide UI elements
        this.editor.transformer.hide();
        this.editor.selectionRect.hide();
        
        // Calculate scale
        const scale = Math.min(width / stage.width(), height / stage.height());
        
        // Get data URL at smaller size
        const dataURL = stage.toDataURL({
            pixelRatio: scale,
            mimeType: 'image/png',
            quality: 0.8
        });
        
        // Show UI elements
        this.editor.transformer.show();
        
        return dataURL;
    }
    
    // ========== BULK EXPORT ==========
    
    async bulkExport(dataArray, format = 'png') {
        // For each data set, apply to dynamic fields and export
        const results = [];
        
        for (let i = 0; i < dataArray.length; i++) {
            const data = dataArray[i];
            
            // Apply dynamic data
            this.editor.setDynamicData(data);
            
            // Wait for redraw
            await new Promise(resolve => setTimeout(resolve, 100));
            
            // Export
            if (format === 'png') {
                const dataURL = this.getDataURL();
                results.push({
                    index: i,
                    data: dataURL
                });
            }
        }
        
        return results;
    }
    
    getDataURL(options = {}) {
        this.editor.transformer.hide();
        this.editor.selectionRect.hide();
        
        const dataURL = this.editor.stage.toDataURL({
            pixelRatio: options.pixelRatio || 2,
            mimeType: options.mimeType || 'image/png',
            quality: options.quality || 1
        });
        
        this.editor.transformer.show();
        
        return dataURL;
    }
    
    // ========== UTILITY METHODS ==========
    
    showNotification(message, type = 'info') {
        if (this.editor.uiManager) {
            this.editor.uiManager.showNotification(message, type);
        } else {
            console.log(`[${type}] ${message}`);
        }
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExportManager2;
}
