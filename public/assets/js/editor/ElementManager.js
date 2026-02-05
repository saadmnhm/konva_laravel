// Global variables and layer
let elementManagerLayer;
let elementManagerTransformer;

function ElementManager(editor) {

    this.editor = editor;
    this.container = document.querySelector('.paper-container');
    this.paper = document.querySelector('.paper-a4');
    elementManagerLayer = new Konva.Layer();
    const layer = elementManagerLayer;

    // create transformer
    const tr = new Konva.Transformer();
    elementManagerTransformer = tr;
    layer.add(tr);
    stage.add(layer);


    // add a new feature, lets add ability to draw selection rectangle
    let selectionRectangle = new Konva.Rect({
        fill: 'rgba(0,0,255,0.5)',
        visible: false,
    });
    layer.add(selectionRectangle);

    let x1, y1, x2, y2;
        stage.on('mousedown touchstart', (e) => {
        // do nothing if we mousedown on any shape
        if (e.target !== stage) {
        return;
    }
    x1 = stage.getPointerPosition().x;
    y1 = stage.getPointerPosition().y;
    x2 = stage.getPointerPosition().x;
    y2 = stage.getPointerPosition().y;

    selectionRectangle.setAttrs({
        x: x1,
        y: y1,
        width: 0,
        height: 0,
        visible: true,
    });
    });

    stage.on('mousemove touchmove', () => {
    // do nothing if we didn't start selection
    if (!selectionRectangle.visible()) {
        return;
    }
    x2 = stage.getPointerPosition().x;
    y2 = stage.getPointerPosition().y;

    selectionRectangle.setAttrs({
        x: Math.min(x1, x2),
        y: Math.min(y1, y2),
        width: Math.abs(x2 - x1),
        height: Math.abs(y2 - y1),
    });
    });

    stage.on('mouseup touchend', () => {
    // do nothing if we didn't start selection
    if (!selectionRectangle.visible()) {
        return;
    }
    // update visibility in timeout, so we can check it in click event
    setTimeout(() => {
        selectionRectangle.visible(false);
    });

        var allShapes = stage.find('.rect, .circle');

        var box = selectionRectangle.getClientRect();

        var selected = allShapes.filter((allShapes) =>
        Konva.Util.haveIntersection(box, allShapes.getClientRect())
        );

        tr.nodes(selected);
    });

    // clicks should select/deselect shapes
    stage.on('click tap', function (e) {
    // if we are selecting with rect, do nothing
    if (selectionRectangle.visible() && selectionRectangle.width() > 0 && selectionRectangle.height() > 0) {
    return;
    }

    // if click on empty area - remove all selections
    if (e.target === stage) {
        tr.nodes([]);
        return;
    }

    // do nothing if clicked NOT on our rectangles
    if (e.target.hasName('text')) {
        return;
    }

    // do we pressed shift or ctrl?
    const metaPressed = e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey;
    const isSelected = tr.nodes().indexOf(e.target) >= 0;

    if (!metaPressed && !isSelected) {
        tr.nodes([e.target]);
        
        if (e.target.hasName('text')) {
            elementManagerTransformer.nodes([e.target]);
            elementManagerTransformer.setAttrs({
                enabledAnchors: ['middle-left', 'middle-right'],
            });
        } else {
            elementManagerTransformer.nodes([e.target]);
            elementManagerTransformer.setAttrs({
                enabledAnchors: ['top-left', 'top-center', 'top-right', 'middle-right', 'middle-left', 'bottom-left', 'bottom-center', 'bottom-right']
            });
        }
        elementManagerTransformer.show();
        elementManagerTransformer.forceUpdate();
    } else if (metaPressed && isSelected) {
        const nodes = tr.nodes().slice(); 
        nodes.splice(nodes.indexOf(e.target), 1);
        tr.nodes(nodes);
    } else if (metaPressed && !isSelected) {
        const nodes = tr.nodes().concat([e.target]);
        tr.nodes(nodes);
    }
    });



    
    


 

    function headingText() {
        const simpleText = new Konva.Text({
            x: stage.width() / 2,
            y: 15,
            text: 'Simple Text',
            fontSize: 30,
            width: 200,
            fontFamily: 'Calibri',
            fill: 'green',
            name: 'text',
            draggable: true,
        });



        simpleText.offsetX(simpleText.width() / 2);
        layer.add(simpleText);


        simpleText.on('click', function () {
            // Use the global transformer
            elementManagerTransformer.nodes([simpleText]);
            elementManagerTransformer.setAttrs({
                enabledAnchors: ['middle-left', 'middle-right'],
            });
            elementManagerTransformer.show();
            elementManagerTransformer.forceUpdate();

            simpleText.on('transform', function () {
                // Fix scaling issue
                const scaleX = simpleText.scaleX();
                simpleText.setAttrs({
                    width: simpleText.width() * scaleX,
                    scaleX: 1,
                });
            });
            
            stage.on('click tap', function (e) {
                if (e.target === stage) {
                    elementManagerTransformer.nodes([]);
                    return;
                }
            });
        });
        simpleText.on('dblclick dbltap', () => {
            simpleText.hide();
            elementManagerTransformer.hide(); // Hide transformer while editing
            
            const textPosition = simpleText.absolutePosition();
            const stageBox = stage.container().getBoundingClientRect();

            const areaPosition = {
                x: stageBox.left + textPosition.x,
                y: stageBox.top + textPosition.y,
            };

            const textarea = document.createElement('textarea');
            document.body.appendChild(textarea);

            textarea.value = simpleText.text();
            textarea.style.position = 'absolute';
            textarea.style.top = (areaPosition.y + 24)  +  'px';
            textarea.style.left = (areaPosition.x - 91) + 'px';
            textarea.style.width = simpleText.width() - simpleText.padding() * 2 + 'px';
            textarea.style.height = simpleText.height() - simpleText.padding() * 2 + 5 + 'px';
            textarea.style.fontSize = simpleText.fontSize() + 'px';
            textarea.style.border = 'none';
            textarea.style.padding = '0px';
            textarea.style.margin = '0px';
            textarea.style.overflow = 'hidden';
            textarea.style.background = 'none';
            textarea.style.outline = 'none';
            textarea.style.resize = 'none';
            textarea.style.lineHeight = simpleText.lineHeight().toString();
            textarea.style.fontFamily = simpleText.fontFamily();
            textarea.style.transformOrigin = 'left top';
            textarea.style.textAlign = simpleText.align();
            textarea.style.color = 'black';
            textarea.style.zIndex = 100000;

            const rotation = simpleText.rotation();
            let transform = '';
            if (rotation) {
                transform += 'rotateZ(' + rotation + 'deg)';
            }
            transform += 'translateY(-' + 2 + 'px)';
            textarea.style.transform = transform;

            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 3 + 'px';

            textarea.focus();


            function removeTextarea() {
                textarea.parentNode.removeChild(textarea);
                window.removeEventListener('click', handleOutsideClick);
                window.removeEventListener('touchstart', handleOutsideClick);
                simpleText.show();
                
                // Reattach the global transformer
                elementManagerTransformer.nodes([simpleText]);
                elementManagerTransformer.show();
                elementManagerTransformer.forceUpdate();
                layer.draw();
            }

            function setTextareaWidth(newWidth = 0) {
                if (!newWidth) {
                newWidth = simpleText.placeholder.length * simpleText.fontSize();
                }
                textarea.style.width = newWidth + 'px';
            }

            textarea.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                simpleText.text(textarea.value);
                removeTextarea();
                }
                if (e.key === 'Escape') {
                removeTextarea();
                }
            });

            textarea.addEventListener('keydown', function () {
                const scale = simpleText.getAbsoluteScale().x;
                setTextareaWidth(simpleText.width() * scale);
                textarea.style.height = 'auto';
                textarea.style.height = textarea.scrollHeight + simpleText.fontSize() + 'px';
            });

            function handleOutsideClick(e) {
                if (e.target !== textarea) {
                simpleText.text(textarea.value);
                removeTextarea();
                }
            }
            setTimeout(() => {
                window.addEventListener('click', handleOutsideClick);
            });
        });
    }

    function circleElement() {
        const circle = new Konva.Circle({
            x: stage.width() / 2,
            y: stage.height() / 2,
            radius: 70,
            fill: 'red',
            name: 'circle',
            stroke: 'black',
            strokeWidth: 4,
            draggable: true,

        });

        // add cursor styling
        circle.on('mouseover', function () {
            document.body.style.cursor = 'pointer';
        });
        circle.on('mouseout', function () {
            document.body.style.cursor = 'default';
        });

        layer.add(circle);
    }

    function rectangleElement() {
          const rect = new Konva.Rect({
                x: stage.width() / 2,
                y: stage.height() / 2,
                width: 150,
                height: 100,
                fill: '#ddd',
                stroke: 'black',
                strokeWidth: 1,
                name: 'element rectangle',
                draggable: true,
            });

            layer.add(rect);
    }
    
    function addElement(type) {
        switch (type) {

            case 'circle': {
                    circleElement();
                break;
            }

            case 'text': {
                headingText();
                break;
            }

            case 'rectangle': {
                rectangleElement();
                break;
            }
        }

        layer.draw();
    }

    
    // Expose addElement globally so it can be called from inline onclick handlers
    window.addElement = addElement;

}
