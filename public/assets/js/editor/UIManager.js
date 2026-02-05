function UIManager(editor) {
    this.editor = editor;
    this.textControls = document.getElementById('text-controls');
    this.sharpsControls = document.getElementById('sharps-controls');

    this.init = () => {
        this.bindSideTabs();
    };

    this.bindSideTabs = () => {
        const tabsContainer = document.getElementById('tabs');
        const tabContents = document.querySelectorAll('.tab_content .tab');
        if (!tabsContainer || tabContents.length === 0) return;

        // Delegated click handler so dynamically added/updated <li> work
        tabsContainer.addEventListener('click', (e) => {
            const li = e.target.closest('li');
            if (!li || !tabsContainer.contains(li)) return;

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

        const first = tabsContainer.querySelector('li.active') || tabsContainer.querySelector('li');
        if (first) first.click();
    };
    function onDragStart(e, type) {
        e.dataTransfer.setData("element-type", type);
    }
    function allowDrop(e) {
        e.preventDefault();
    }
    function onDrop(e) {
        e.preventDefault();

        const type = e.dataTransfer.getData("element-type");

        const stageBox = stage.container().getBoundingClientRect();

        const x = e.clientX - stageBox.left;
        const y = e.clientY - stageBox.top;

        if (type === 'heading') {
            const text = new Konva.Text({
            x,
            y,
            text: 'Heading Text',
            fontSize: 32,
            fontStyle: 'bold',
            draggable: true
            });

            layer.add(text);
            layer.draw();
        }
    }
}
