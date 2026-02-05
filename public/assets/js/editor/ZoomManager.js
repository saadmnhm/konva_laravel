// function ZoomManager(editor) {
//     this.editor = editor;
//     this.container = document.querySelector('.paper-container');
//     this.paper = document.querySelector('.paper-a4');

//     this.scale = 0.7;
//     this.minScale = 0.1;
//     this.maxScale = 3;
//     this.step = 0.1;

//     this.x = 0;
//     this.y = 0;

//     /* ================= INIT ================= */
//     this.init = function () {
//         this.bindUI();
//         this.bindWheelZoom();
//         this.fitToScreen();

//         if (window.ResizeObserver) {
//             new ResizeObserver(() => this.fitToScreen()).observe(this.container);
//         }
//     };

//     /* ================= TRANSFORM ================= */
//     this.updateTransform = function () {
//         this.paper.style.transform =
//             `translate(${this.x}px, ${this.y}px) scale(${this.scale})`;
//         this.paper.style.transformOrigin = '0 0';
//         this.updateZoomDisplay();
//     };

//     /* ================= ZOOM CORE ================= */
//     this.zoomAt = function (delta, cx, cy) {
//         const oldScale = this.scale;
//         const newScale = Math.min(
//             this.maxScale,
//             Math.max(this.minScale, oldScale + delta)
//         );

//         if (oldScale === newScale) return;

//         const rect = this.paper.getBoundingClientRect();

//         const dx = (cx - rect.left) / oldScale;
//         const dy = (cy - rect.top) / oldScale;

//         this.scale = newScale;

//         this.x -= dx * (newScale - oldScale);
//         this.y -= dy * (newScale - oldScale);

//         this.updateTransform();
//     };

//     /* ================= BUTTON ZOOM ================= */
//     this.zoomIn = () => {
//         const rect = this.container.getBoundingClientRect();
//         this.zoomAt(
//             this.step,
//             rect.left + rect.width / 2,
//             rect.top + rect.height / 2
//         );
//     };

//     this.zoomOut = () => {
//         const rect = this.container.getBoundingClientRect();
//         this.zoomAt(
//             -this.step,
//             rect.left + rect.width / 2,
//             rect.top + rect.height / 2
//         );
//     };

//     /* ================= FIT ================= */
//     this.fitToScreen = function () {
//         if (!this.editor?.stage) return;

//         const cw = this.container.clientWidth;
//         const ch = this.container.clientHeight;

//         const sw = this.editor.stage.width();
//         const sh = this.editor.stage.height();

//         this.scale = Math.min(cw / sw, ch / sh, 1);

//         this.x = (cw - sw * this.scale) / 2;
//         this.y = (ch - sh * this.scale) / 2;

//         this.updateTransform();
//     };

//     /* ================= WHEEL + CTRL ================= */
//     this.bindWheelZoom = function () {
//         this.container.addEventListener('wheel', (e) => {
//             if (!e.ctrlKey) return;

//             e.preventDefault();

//             const delta = e.deltaY < 0 ? this.step : -this.step;
//             this.zoomAt(delta, e.clientX, e.clientY);
//         }, { passive: false });
//     };

//     /* ================= UI ================= */
//     this.bindUI = function () {
//         document.querySelectorAll('#zoom-in')
//             .forEach(b => b.onclick = this.zoomIn);

//         document.querySelectorAll('#zoom-out')
//             .forEach(b => b.onclick = this.zoomOut);

//         document.querySelectorAll('#fit-to-screen, #fitToPage')
//             .forEach(b => b.onclick = this.fitToScreen);

//         // click on zoom label => reset to 100%
//         document.querySelectorAll('#zoom-level')
//             .forEach(el => el.onclick = () => this.resetTo100());
//     };

//     this.resetTo100 = function () {
//         if (!this.editor?.stage) return;

//         const cw = this.container.clientWidth;
//         const ch = this.container.clientHeight;

//         const sw = this.editor.stage.width();
//         const sh = this.editor.stage.height();

//         this.scale = 1;

//         this.x = (cw - sw) / 2;
//         this.y = (ch - sh) / 2;

//         this.updateTransform();
//     };

//     this.updateZoomDisplay = function () {
//         const pct = Math.round(this.scale * 100);
//         document.querySelectorAll('#zoom-level')
//             .forEach(el => { el.textContent = pct + '%'; });
//     };
// }
