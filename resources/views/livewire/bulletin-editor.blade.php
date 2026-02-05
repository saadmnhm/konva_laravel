<div>

    
    <div class="container-fluid p-0 h-100 ">
        <div class=" d-flex">
            @include('livewire.components.side_bar')
            <div class=" w-100">
                <nav class="navbar navbar-expand-lg" id="navbar">
                    <div class="container-fluid">

                        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span class="navbar-toggler-icon"></span>
                        </button>
                        <div class="collapse navbar-collapse" id="navbarNav">
                            <ul class="navbar-nav me-auto navbar-tabsize">
                                <li class="nav-item">
                                    <button type="button" class="btn btn-sm btn-light me-1" id="undoBtn">
                                        <i class="bi bi-arrow-counterclockwise"></i> Undo
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button type="button" class="btn btn-sm btn-light me-1" id="redoBtn" disabled>
                                        <i class="bi bi-arrow-clockwise"></i> Redo
                                    </button>
                                </li>
                                <li class="nav-item dropdown">
                                    <button class="btn btn-sm btn-light dropdown-toggle me-1" type="button" id="effectsDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                        <i class="bi bi-magic"></i> Effects
                                    </button>
                                    <ul class="dropdown-menu" aria-labelledby="effectsDropdown" style="z-index: 99999;">
                                        <li><a class="dropdown-item" href="#" id="flipHorizontal">Flip Horizontal</a></li>
                                        <li><a class="dropdown-item" href="#" id="flipVertical">Flip Vertical</a></li>
                                        <li><hr class="dropdown-divider"></li>
                                        <li><a class="dropdown-item" href="#" id="applyShadow">Add Shadow</a></li>
                                        <li><a class="dropdown-item" href="#" id="applyBlur">Add Blur</a></li>
                                    </ul>
                                </li>
                                <li class="nav-item">
                                    <button type="button" class="btn btn-sm btn-light me-1" id="fitToPage">
                                        <i class="bi bi-aspect-ratio"></i> Fit to Page
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button type="button" class="btn btn-sm btn-light me-1 d-none" id="applyMask">
                                        <i class="bi bi-crop"></i> Apply Mask
                                    </button>
                                </li>
                            </ul>
                            <ul class="navbar-nav navbar-tabsize">
                                <li class="nav-item">
                                    <div class="dropdown d-inline">
                                    <button type="button" class="btn btn-sm btn-light me-1 dropdown-toggle" id="positionBtn" data-bs-toggle="dropdown" aria-expanded="false">
                                        <i class="bi bi-layers"></i> Position
                                    </button>
                                    <ul class="dropdown-menu positionBtn" aria-labelledby="positionBtn" style="z-index: 999999;">
                                        <li><a class="dropdown-item" href="#" id="bringForwardBtn">Bring Forward</a></li>
                                        <!-- <li><a class="dropdown-item" href="#" id="sendBackwardBtn">Send Backward</a></li> -->
                                        <li><a class="dropdown-item" href="#" id="bringToFrontBtn">Bring to Front</a></li>
                                        <li><a class="dropdown-item" href="#" id="sendToBackBtn">Send to Back</a></li>
                                    </ul>
                                    </div>
                                </li>
                                <li class="nav-item">
                                    <button type="button" class="btn btn-sm btn-light me-1" id="lockBtn">
                                        <i class="bi bi-lock"></i>
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button type="button" class="btn btn-sm btn-light me-1" id="duplicateBtn">
                                        <i class="bi bi-copy"></i>
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button type="button" class="btn btn-sm btn-success me-1" id="saveProjectBtn">
                                        <i class="bi bi-save"></i> Save
                                    </button>
                                </li>
                                    <li class="nav-item dropdown">
                                        <button class="btn btn-sm btn-primary dropdown-toggle" type="button" id="downloadDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                            <i class="bi bi-download"></i> Download
                                        </button>
                                        <ul class="dropdown-menu" aria-labelledby="downloadDropdown" style="z-index: 99999;">
                                            <li>
                                                <button class="dropdown-item" id="downloadPagePngBtn">Save PNG</button>
                                            </li>
                                            <li>
                                                <button class="dropdown-item" id="downloadPagePdfBtn">Save PDF</button>
                                            </li>
                                        </ul>
                                    </li>
                            </ul>
                        </div>
                    </div>

                </nav>
                @include('livewire.components.edit_control')

                <div class="zoom_creation_mobile_tools d-flex justify-content-center align-items-center ">
                    @include('livewire.components.mobile_control')
                    
                </div>

                <div class="d-flex justify-content-center align-items-center flex-column canvas-workspace">
                    <div class="paper-container">
                        <div class="paper-a4">
                            <div id="konva_container" class="konva-container"></div>
                        </div>
                     </div>
                    
                    @include('livewire.components.zoom')
                    
                    @include('livewire.components.page_swip')

                </div>
                
            </div>
        </div>
    </div>

    <div class="modal fade" id="pdfExportModal" tabindex="-1" aria-labelledby="pdfExportModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="pdfExportModalLabel">Export PDF</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form id="pdfExportForm">
                    <div class="mb-3">
                        <label for="pdfFilename" class="form-label">PDF Filename</label>
                        <input type="text" class="form-control" id="pdfFilename" placeholder="Enter filename" value="canvas-page-1.pdf">
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="exportAllPages">
                        <label class="form-check-label" for="exportAllPages">
                            Export all pages
                        </label>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="button" class="btn btn-primary" id="confirmPdfExport">Export</button>
            </div>
        </div>
    </div>
</div>

<div class="modal fade" id="templateNameModal" tabindex="-1" aria-labelledby="templateNameModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="templateNameModalLabel">Enter Template Name</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <input type="text" id="templateNameInput" class="form-control" placeholder="my-template.html">
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" id="confirmTemplateNameBtn">Save</button>
      </div>
    </div>
  </div>
</div>


</div>