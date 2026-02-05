/**
 * BulletinEditor Initialization Script
 * This file initializes the complete editor with all managers
 */

// Global initialization function
function initBulletinEditor(containerId = 'konva_container', options = {}) {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            createEditor(containerId, options);
        });
    } else {
        createEditor(containerId, options);
    }
}

function createEditor(containerId, options) {
    // Check if Konva is available
    if (typeof Konva === 'undefined') {
        console.error('Konva.js is not loaded. Please include Konva.js before the editor scripts.');
        return null;
    }
    
    // Check if container exists
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container #${containerId} not found`);
        return null;
    }
    
    // Default options
    const defaultOptions = {
        width: 794,  // A4 width at 96 DPI
        height: 1123, // A4 height at 96 DPI
        backgroundColor: '#ffffff'
    };
    
    // Get dimensions from container data attributes or inputs
    const widthInput = document.getElementById('customWidth');
    const heightInput = document.getElementById('customHeight');
    const bgColorInput = document.getElementById('bgColor');
    
    const finalOptions = {
        ...defaultOptions,
        ...options,
        width: parseInt(widthInput?.value) || options.width || defaultOptions.width,
        height: parseInt(heightInput?.value) || options.height || defaultOptions.height,
        backgroundColor: bgColorInput?.value || options.backgroundColor || defaultOptions.backgroundColor
    };
    
    // Create the editor
    try {
        const editor = new BulletinEditor(containerId, finalOptions);
        
        console.log('BulletinEditor initialized with options:', finalOptions);
        
        // Expose globally for debugging
        window.editor = editor;
        
        // Dispatch ready event
        document.dispatchEvent(new CustomEvent('editor:ready', { detail: { editor } }));
        
        return editor;
        
    } catch (error) {
        console.error('Failed to initialize BulletinEditor:', error);
        return null;
    }
}

// Auto-initialize if container exists
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('konva_container');
    if (container && typeof BulletinEditor !== 'undefined') {
        initBulletinEditor();
    }
});

// Expose initialization function globally
window.initBulletinEditor = initBulletinEditor;
