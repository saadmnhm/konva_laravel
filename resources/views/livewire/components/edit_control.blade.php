            <div id="text-controls" style="display: none;" >
                <div class="d-flex justify-content-around mt-2">
                        <div class="mb-2 d-flex child">
                            <label class="form-label">Font:</label>
                            <select id="fontFamily" class="form-select form-select-sm">
                                <option value="Arial">Arial</option>
                                <option value="Times New Roman">Times New Roman</option>
                                <option value="Helvetica">Helvetica</option>
                                <option value="Georgia">Georgia</option>
                                <option value="Verdana">Verdana</option>
                                <option value="Comic Sans MS">Comic Sans MS</option>
                                <option value="Impact">Impact</option>
                            </select> 
                            <button id="addFontBtn" >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"/></svg>
                            </button>
                        </div>
                        <div class="mb-2 d-flex child">
                            <label class="form-label">Size:</label>
                            <input type="number" id="fontSize" class="form-control form-control-sm" min="8" max="200" >
                        </div>
                        
                        <div class="mb-2 d-flex child">
                            <label class="form-label">Color:</label>
                            <input type="color" id="fontColor" class="form-control form-control-color" >
                        </div>
                        
                        <div class="mb-2 d-flex child">
                            <label class="form-label">Style:</label>
                            <div class="btn-group w-100" role="group">
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="boldBtn"><i class="bi bi-type-bold"></i></button>
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="italicBtn"><i class="bi bi-type-italic"></i></button>
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="underlineBtn"><i class="bi bi-type-underline"></i></button>
                            </div>
                        </div>
                        
                        <div class="mb-2 d-flex child">
                            <label class="form-label">Align:</label>
                            <div class="btn-group w-100" role="group">
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="alignLeft"><i class="bi bi-text-left"></i></button>
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="alignCenter"><i class="bi bi-text-center"></i></button>
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="alignRight"><i class="bi bi-text-right"></i></button>
                            </div>
                        </div>
                        <!-- <div class="mb-2 d-flex child">
                            <label class="form-label">V Align:</label>
                            <div class="btn-group w-100" role="group">
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="vAlignTop" title="Vertical Align Top">T</button>
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="vAlignMiddle" title="Vertical Align Middle">M</button>
                                <button type="button" class="btn btn-outline-secondary btn-sm" id="vAlignBottom" title="Vertical Align Bottom">B</button>
                            </div>
                        </div> -->

                        
                </div>
            </div>
            <div id="sharps-controls" style="display: none;" >
                <div class="d-flex justify-content-around mt-2">
                    <div class="mb-2 d-flex child">
                        <label class="form-label">width</label>
                        <input type="number" id="sharpswidth" class="form-control form-control-sm" min="8"  >
                    </div>
                    
                    <div class="mb-2 d-flex child">
                        <label class="form-label">height</label>
                        <input type="number" id="sharpsheight" class="form-control form-control-sm" min="8"  >
                    </div>

                    <div class="mb-2 d-flex child">
                        <label class="form-label">fill:</label>
                        <input type="color" id="sharpsFill" class="form-control form-control-color" >
                    </div>
                    
                    <div class="mb-2 d-flex child">
                        <label class="form-label">stroke:</label>
                        <input type="color" id="sharpsStroke" class="form-control form-control-color" >
                    </div>

                    <div class="mb-2 d-flex child">
                        <label class="form-label">stroke-width:</label>
                        <input type="number" id="sharpsStrokeWidth" class="form-control form-control-sm" min="1" value="1">
                    </div>
                    
                    
                </div>
            </div>

            <div class="table-edit-controls" id="tableEditControls">
                <div class="mt-2 d-flex gap-5">
                    <div class="form-group d-flex">
                        <label class="form-label">Cell width</label>
                        <div class="table-dimension-inputs">
                            <input type="number" id="tableCellWidth" class="form-control" placeholder="Width" min="20" max="300">
                        </div>
                    </div>
                    <div class="form-group d-flex">
                        <label class="form-label">Cell height</label>
                        <div class="table-dimension-inputs">
                            <input type="number" id="tableCellHeight" class="form-control" placeholder="Height" min="20" max="200">
                        </div>
                    </div>
                    
                    <div class="form-group d-flex">
                        <label class="form-label">Cell Background</label>
                        <div class="table-cell-color">
                            <input type="color" id="tableCellColor" value="#ffffff">
                        <input type="text" id="tableCellColorHex" class="form-control" placeholder="#ffffff">
                        </div>
                    </div>
                    
                    <div class="form-group d-flex">
                        <label class="form-label">Border</label>
                        <div class="table-cell-border">
                            <input type="number" id="tableBorderWidth" class="form-control" placeholder="Width" min="0" max="10" value="1">
                            <input type="color" id="tableBorderColor" value="#000000">
                        </div>
                    </div>

                    <div class="mb-2">



                        <button id="addRowBtn" class="btn btn-outline-primary"
                            data-bs-toggle="tooltip" data-bs-placement="top" title="Add Row">
                            <i class="fas fa-plus fa-rotate-90"></i>
                        </button>

                        <button id="addSideColumnBtn" class="btn btn-outline-primary"
                            data-bs-toggle="tooltip" data-bs-placement="top" title="Add Column">
                            <i class="fas fa-table-columns"></i>
                        </button>

                        <button id="deleteRowBtn" class="btn btn-outline-danger"
                            data-bs-toggle="tooltip" data-bs-placement="top" title="Delete Row">
                            <i class="fas fa-trash-can-arrow-up"></i>
                        </button>

                        <button id="applyTableChanges" class="btn btn-outline-success"
                            data-bs-toggle="tooltip" data-bs-placement="top" title="Apply Changes">
                            <i class="fas fa-check"></i>
                        </button>
                        <button id="mergeCellsBtn" class="btn btn-outline-secondary" data-bs-toggle="tooltip" data-bs-placement="top" title="Merge Selected Cells">
                            <i class="fas fa-object-group"></i>
                        </button>
                    </div>
                </div>
                

            </div>