class ExportManager {
    constructor(editor) {
        this.editor = editor;
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        document.getElementById('downloadPagePngBtn')?.addEventListener('click', () => this.asPNG());
        document.getElementById('downloadPagePdfBtn')?.addEventListener('click', () => this.asPDF());
    }

    _toDataURL(mimeType = 'image/png', quality = 1.0) {
        return this.editor.stage.toDataURL({
            mimeType,
            quality,
            pixelRatio: 2 // Higher resolution
        });
    }

    asPNG() {
        const uri = this._toDataURL();
        this._download(uri, 'bulletin.png');
    }

    asPDF() {
        const uri = this._toDataURL('image/jpeg', 0.8);
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: this.editor.stage.width() > this.editor.stage.height() ? 'landscape' : 'portrait',
            unit: 'px',
            format: [this.editor.stage.width(), this.editor.stage.height()]
        });
        pdf.addImage(uri, 'JPEG', 0, 0, this.editor.stage.width(), this.editor.stage.height());
        pdf.save('bulletin.pdf');
    }

    _download(uri, name) {
        const link = document.createElement('a');
        link.download = name;
        link.href = uri;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}
