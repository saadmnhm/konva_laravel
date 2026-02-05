/**
 * TableManager - Table creation and editing
 * Full table support with cell selection, merging, and styling
 */
class TableManager {
    constructor(editor) {
        this.editor = editor;
        this.layer = editor.layers.main;
        
        // Default table properties
        this.defaults = {
            cellWidth: 100,
            cellHeight: 40,
            borderWidth: 1,
            borderColor: '#000000',
            cellFill: '#ffffff',
            textColor: '#000000',
            fontSize: 14,
            fontFamily: 'Arial',
            padding: 5
        };
        
        // Current selection state
        this.selectedTable = null;
        this.selectedCells = [];
        
        this.bindUI();
    }
    
    bindUI() {
        // Add table button
        document.getElementById('addTableBtn')?.addEventListener('click', () => {
            const rows = parseInt(document.getElementById('tableRows')?.value) || 3;
            const cols = parseInt(document.getElementById('tableCols')?.value) || 3;
            this.createTable(rows, cols);
        });
        
        // Table editing controls
        document.getElementById('addRowBtn')?.addEventListener('click', () => this.addRow());
        document.getElementById('addSideColumnBtn')?.addEventListener('click', () => this.addColumn());
        document.getElementById('deleteRowBtn')?.addEventListener('click', () => this.deleteRow());
        document.getElementById('applyTableChanges')?.addEventListener('click', () => this.applyChanges());
        document.getElementById('mergeCellsBtn')?.addEventListener('click', () => this.mergeCells());
        
        // Style controls
        document.getElementById('tableCellWidth')?.addEventListener('change', (e) => {
            this.updateCellWidth(parseInt(e.target.value));
        });
        
        document.getElementById('tableCellHeight')?.addEventListener('change', (e) => {
            this.updateCellHeight(parseInt(e.target.value));
        });
        
        document.getElementById('tableCellColor')?.addEventListener('change', (e) => {
            this.updateCellFill(e.target.value);
        });
        
        document.getElementById('tableBorderWidth')?.addEventListener('change', (e) => {
            this.updateBorderWidth(parseInt(e.target.value));
        });
        
        document.getElementById('tableBorderColor')?.addEventListener('change', (e) => {
            this.updateBorderColor(e.target.value);
        });
    }
    
    // ========== TABLE CREATION ==========
    
    createTable(rows = 3, cols = 3, options = {}) {
        const stage = this.editor.stage;
        const x = options.x || stage.width() / 2 - (cols * this.defaults.cellWidth) / 2;
        const y = options.y || stage.height() / 2 - (rows * this.defaults.cellHeight) / 2;
        
        // Create table group
        const tableGroup = new Konva.Group({
            x,
            y,
            draggable: true,
            name: 'element table'
        });
        
        // Store table metadata
        tableGroup.setAttr('tableData', {
            rows,
            cols,
            cellWidth: options.cellWidth || this.defaults.cellWidth,
            cellHeight: options.cellHeight || this.defaults.cellHeight,
            cells: []
        });
        
        // Create cells
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const cell = this.createCell(row, col, tableGroup.getAttr('tableData'));
                tableGroup.add(cell);
            }
        }
        
        // Setup table events
        this.setupTableEvents(tableGroup);
        
        // Add to editor
        this.editor.addElement(tableGroup);
        this.editor.selectElement(tableGroup);
        
        return tableGroup;
    }
    
    createCell(row, col, tableData) {
        const x = col * tableData.cellWidth;
        const y = row * tableData.cellHeight;
        
        // Cell group
        const cellGroup = new Konva.Group({
            x,
            y,
            name: 'table-cell'
        });
        
        // Store cell metadata
        cellGroup.setAttr('cellData', {
            row,
            col,
            rowSpan: 1,
            colSpan: 1,
            merged: false
        });
        
        // Cell background
        const cellRect = new Konva.Rect({
            x: 0,
            y: 0,
            width: tableData.cellWidth,
            height: tableData.cellHeight,
            fill: this.defaults.cellFill,
            stroke: this.defaults.borderColor,
            strokeWidth: this.defaults.borderWidth,
            name: 'cell-bg'
        });
        
        // Cell text
        const cellText = new Konva.Text({
            x: this.defaults.padding,
            y: this.defaults.padding,
            width: tableData.cellWidth - this.defaults.padding * 2,
            height: tableData.cellHeight - this.defaults.padding * 2,
            text: '',
            fontSize: this.defaults.fontSize,
            fontFamily: this.defaults.fontFamily,
            fill: this.defaults.textColor,
            align: 'center',
            verticalAlign: 'middle',
            name: 'cell-text'
        });
        
        cellGroup.add(cellRect);
        cellGroup.add(cellText);
        
        // Cell events
        this.setupCellEvents(cellGroup);
        
        return cellGroup;
    }
    
    // ========== EVENT HANDLERS ==========
    
    setupTableEvents(tableGroup) {
        tableGroup.on('click tap', (e) => {
            e.cancelBubble = true;
            this.selectedTable = tableGroup;
            this.editor.selectElement(tableGroup);
            this.showTableControls(true);
        });
        
        tableGroup.on('dragend', () => {
            this.editor.historyManager.saveState();
        });
    }
    
    setupCellEvents(cellGroup) {
        const cellRect = cellGroup.findOne('.cell-bg');
        const cellText = cellGroup.findOne('.cell-text');
        
        // Click to select cell
        cellGroup.on('click tap', (e) => {
            e.cancelBubble = true;
            
            const metaPressed = e.evt.shiftKey || e.evt.ctrlKey;
            
            if (metaPressed) {
                // Add to selection
                if (!this.selectedCells.includes(cellGroup)) {
                    this.selectedCells.push(cellGroup);
                    cellRect.stroke('#007bff');
                    cellRect.strokeWidth(2);
                }
            } else {
                // Single selection
                this.clearCellSelection();
                this.selectedCells = [cellGroup];
                cellRect.stroke('#007bff');
                cellRect.strokeWidth(2);
            }
            
            this.layer.batchDraw();
        });
        
        // Double-click to edit text
        cellGroup.on('dblclick dbltap', (e) => {
            e.cancelBubble = true;
            this.editCellText(cellGroup);
        });
        
        // Hover effect
        cellGroup.on('mouseenter', () => {
            if (!this.selectedCells.includes(cellGroup)) {
                cellRect.stroke('#aaaaaa');
            }
            document.body.style.cursor = 'cell';
            this.layer.batchDraw();
        });
        
        cellGroup.on('mouseleave', () => {
            if (!this.selectedCells.includes(cellGroup)) {
                cellRect.stroke(this.defaults.borderColor);
            }
            document.body.style.cursor = 'default';
            this.layer.batchDraw();
        });
    }
    
    editCellText(cellGroup) {
        const cellText = cellGroup.findOne('.cell-text');
        const cellRect = cellGroup.findOne('.cell-bg');
        const tableGroup = cellGroup.parent;
        
        // Hide cell text
        cellText.hide();
        
        // Get position
        const absPos = cellGroup.absolutePosition();
        const stageBox = this.editor.stage.container().getBoundingClientRect();
        const scale = this.editor.zoom;
        
        // Create textarea
        const textarea = document.createElement('textarea');
        document.body.appendChild(textarea);
        
        textarea.value = cellText.text();
        textarea.style.cssText = `
            position: absolute;
            top: ${stageBox.top + absPos.y * scale}px;
            left: ${stageBox.left + absPos.x * scale}px;
            width: ${cellRect.width() * scale}px;
            height: ${cellRect.height() * scale}px;
            font-size: ${cellText.fontSize() * scale}px;
            font-family: ${cellText.fontFamily()};
            text-align: center;
            border: 2px solid #007bff;
            background: white;
            padding: 2px;
            margin: 0;
            outline: none;
            resize: none;
            z-index: 100000;
        `;
        
        textarea.focus();
        textarea.select();
        
        const saveAndClose = () => {
            cellText.text(textarea.value);
            document.body.removeChild(textarea);
            cellText.show();
            this.layer.batchDraw();
            this.editor.historyManager.saveState();
            
            window.removeEventListener('click', handleOutsideClick);
        };
        
        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                textarea.value = cellText.text();
                saveAndClose();
            }
            if (e.key === 'Enter' && !e.shiftKey) {
                saveAndClose();
            }
            if (e.key === 'Tab') {
                e.preventDefault();
                saveAndClose();
                // Move to next cell
                this.moveToNextCell(cellGroup, e.shiftKey);
            }
        });
        
        const handleOutsideClick = (e) => {
            if (e.target !== textarea) {
                saveAndClose();
            }
        };
        
        setTimeout(() => {
            window.addEventListener('click', handleOutsideClick);
        }, 100);
    }
    
    moveToNextCell(currentCell, reverse = false) {
        const tableGroup = currentCell.parent;
        const cells = tableGroup.find('.table-cell');
        const currentIndex = cells.indexOf(currentCell);
        
        let nextIndex = reverse ? currentIndex - 1 : currentIndex + 1;
        
        if (nextIndex >= 0 && nextIndex < cells.length) {
            const nextCell = cells[nextIndex];
            this.clearCellSelection();
            this.selectedCells = [nextCell];
            nextCell.findOne('.cell-bg').stroke('#007bff');
            nextCell.findOne('.cell-bg').strokeWidth(2);
            this.layer.batchDraw();
            
            // Auto-edit next cell
            setTimeout(() => this.editCellText(nextCell), 50);
        }
    }
    
    // ========== TABLE OPERATIONS ==========
    
    addRow(position = 'bottom') {
        if (!this.selectedTable) return;
        
        const tableData = this.selectedTable.getAttr('tableData');
        const newRow = position === 'bottom' ? tableData.rows : 0;
        
        // Create new cells for the row
        for (let col = 0; col < tableData.cols; col++) {
            const cell = this.createCell(tableData.rows, col, tableData);
            this.selectedTable.add(cell);
        }
        
        // Update table data
        tableData.rows++;
        this.selectedTable.setAttr('tableData', tableData);
        
        // Update existing cell positions if adding to top
        if (position === 'top') {
            this.repositionCells();
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    addColumn(position = 'right') {
        if (!this.selectedTable) return;
        
        const tableData = this.selectedTable.getAttr('tableData');
        
        // Create new cells for the column
        for (let row = 0; row < tableData.rows; row++) {
            const cell = this.createCell(row, tableData.cols, tableData);
            this.selectedTable.add(cell);
        }
        
        // Update table data
        tableData.cols++;
        this.selectedTable.setAttr('tableData', tableData);
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    deleteRow() {
        if (!this.selectedTable || this.selectedCells.length === 0) return;
        
        const tableData = this.selectedTable.getAttr('tableData');
        if (tableData.rows <= 1) return; // Keep at least one row
        
        // Get row to delete from selected cell
        const cellData = this.selectedCells[0].getAttr('cellData');
        const rowToDelete = cellData.row;
        
        // Remove cells in this row
        const cells = this.selectedTable.find('.table-cell');
        cells.forEach(cell => {
            if (cell.getAttr('cellData').row === rowToDelete) {
                cell.destroy();
            }
        });
        
        // Update remaining cells
        this.selectedTable.find('.table-cell').forEach(cell => {
            const data = cell.getAttr('cellData');
            if (data.row > rowToDelete) {
                data.row--;
                cell.setAttr('cellData', data);
                cell.y((data.row) * tableData.cellHeight);
            }
        });
        
        // Update table data
        tableData.rows--;
        this.selectedTable.setAttr('tableData', tableData);
        
        this.selectedCells = [];
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    deleteColumn() {
        if (!this.selectedTable || this.selectedCells.length === 0) return;
        
        const tableData = this.selectedTable.getAttr('tableData');
        if (tableData.cols <= 1) return; // Keep at least one column
        
        // Get column to delete from selected cell
        const cellData = this.selectedCells[0].getAttr('cellData');
        const colToDelete = cellData.col;
        
        // Remove cells in this column
        this.selectedTable.find('.table-cell').forEach(cell => {
            if (cell.getAttr('cellData').col === colToDelete) {
                cell.destroy();
            }
        });
        
        // Update remaining cells
        this.selectedTable.find('.table-cell').forEach(cell => {
            const data = cell.getAttr('cellData');
            if (data.col > colToDelete) {
                data.col--;
                cell.setAttr('cellData', data);
                cell.x(data.col * tableData.cellWidth);
            }
        });
        
        // Update table data
        tableData.cols--;
        this.selectedTable.setAttr('tableData', tableData);
        
        this.selectedCells = [];
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    mergeCells() {
        if (!this.selectedTable || this.selectedCells.length < 2) return;
        
        // Get bounds of selection
        let minRow = Infinity, maxRow = -Infinity;
        let minCol = Infinity, maxCol = -Infinity;
        
        this.selectedCells.forEach(cell => {
            const data = cell.getAttr('cellData');
            minRow = Math.min(minRow, data.row);
            maxRow = Math.max(maxRow, data.row);
            minCol = Math.min(minCol, data.col);
            maxCol = Math.max(maxCol, data.col);
        });
        
        const tableData = this.selectedTable.getAttr('tableData');
        
        // Keep first cell, expand it
        const firstCell = this.selectedCells[0];
        const firstCellData = firstCell.getAttr('cellData');
        const firstCellRect = firstCell.findOne('.cell-bg');
        const firstCellText = firstCell.findOne('.cell-text');
        
        // Calculate merged size
        const mergedWidth = (maxCol - minCol + 1) * tableData.cellWidth;
        const mergedHeight = (maxRow - minRow + 1) * tableData.cellHeight;
        
        // Update first cell
        firstCell.x(minCol * tableData.cellWidth);
        firstCell.y(minRow * tableData.cellHeight);
        firstCellRect.width(mergedWidth);
        firstCellRect.height(mergedHeight);
        firstCellText.width(mergedWidth - this.defaults.padding * 2);
        firstCellText.height(mergedHeight - this.defaults.padding * 2);
        
        firstCellData.row = minRow;
        firstCellData.col = minCol;
        firstCellData.rowSpan = maxRow - minRow + 1;
        firstCellData.colSpan = maxCol - minCol + 1;
        firstCellData.merged = true;
        firstCell.setAttr('cellData', firstCellData);
        
        // Remove other selected cells
        for (let i = 1; i < this.selectedCells.length; i++) {
            this.selectedCells[i].destroy();
        }
        
        this.selectedCells = [firstCell];
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== STYLING METHODS ==========
    
    updateCellWidth(width) {
        if (!this.selectedTable) return;
        
        const tableData = this.selectedTable.getAttr('tableData');
        tableData.cellWidth = width;
        
        this.selectedTable.find('.table-cell').forEach(cell => {
            const data = cell.getAttr('cellData');
            const cellRect = cell.findOne('.cell-bg');
            const cellText = cell.findOne('.cell-text');
            
            cell.x(data.col * width);
            cellRect.width(width * data.colSpan);
            cellText.width(width * data.colSpan - this.defaults.padding * 2);
        });
        
        this.selectedTable.setAttr('tableData', tableData);
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    updateCellHeight(height) {
        if (!this.selectedTable) return;
        
        const tableData = this.selectedTable.getAttr('tableData');
        tableData.cellHeight = height;
        
        this.selectedTable.find('.table-cell').forEach(cell => {
            const data = cell.getAttr('cellData');
            const cellRect = cell.findOne('.cell-bg');
            const cellText = cell.findOne('.cell-text');
            
            cell.y(data.row * height);
            cellRect.height(height * data.rowSpan);
            cellText.height(height * data.rowSpan - this.defaults.padding * 2);
        });
        
        this.selectedTable.setAttr('tableData', tableData);
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    updateCellFill(color) {
        if (this.selectedCells.length === 0) return;
        
        this.selectedCells.forEach(cell => {
            cell.findOne('.cell-bg').fill(color);
        });
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    updateBorderWidth(width) {
        if (this.selectedCells.length === 0 && this.selectedTable) {
            // Apply to all cells
            this.selectedTable.find('.cell-bg').forEach(rect => {
                rect.strokeWidth(width);
            });
        } else {
            // Apply to selected cells
            this.selectedCells.forEach(cell => {
                cell.findOne('.cell-bg').strokeWidth(width);
            });
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    updateBorderColor(color) {
        if (this.selectedCells.length === 0 && this.selectedTable) {
            // Apply to all cells
            this.selectedTable.find('.cell-bg').forEach(rect => {
                rect.stroke(color);
            });
        } else {
            // Apply to selected cells
            this.selectedCells.forEach(cell => {
                cell.findOne('.cell-bg').stroke(color);
            });
        }
        
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // ========== UTILITY METHODS ==========
    
    clearCellSelection() {
        this.selectedCells.forEach(cell => {
            const cellRect = cell.findOne('.cell-bg');
            if (cellRect) {
                cellRect.stroke(this.defaults.borderColor);
                cellRect.strokeWidth(this.defaults.borderWidth);
            }
        });
        this.selectedCells = [];
    }
    
    showTableControls(show) {
        const controls = document.getElementById('tableEditControls');
        if (controls) {
            controls.style.display = show ? 'block' : 'none';
        }
    }
    
    repositionCells() {
        if (!this.selectedTable) return;
        
        const tableData = this.selectedTable.getAttr('tableData');
        
        this.selectedTable.find('.table-cell').forEach(cell => {
            const data = cell.getAttr('cellData');
            cell.x(data.col * tableData.cellWidth);
            cell.y(data.row * tableData.cellHeight);
        });
    }
    
    applyChanges() {
        this.layer.batchDraw();
        this.editor.historyManager.saveState();
    }
    
    // Set table data dynamically
    setTableData(tableGroup, data) {
        const cells = tableGroup.find('.table-cell');
        
        data.forEach((rowData, rowIndex) => {
            rowData.forEach((cellValue, colIndex) => {
                const cell = cells.find(c => {
                    const d = c.getAttr('cellData');
                    return d.row === rowIndex && d.col === colIndex;
                });
                
                if (cell) {
                    const cellText = cell.findOne('.cell-text');
                    if (cellText) {
                        cellText.text(cellValue.toString());
                    }
                }
            });
        });
        
        this.layer.batchDraw();
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TableManager;
}
