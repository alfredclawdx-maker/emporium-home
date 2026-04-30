/**
 * UI Controller for GraniteStudio
 * ===============================
 * Manages all UI interactions and state synchronization with StudioCore.
 * Framework-agnostic, responds to DOM elements and StudioCore events.
 */

class UIController {
  constructor(studioCore, config = {}) {
    this.studio = studioCore;
    this.config = config;
    this.currentSelectedMaterial = null;
    this.currentSelectedSurface = null;
    this.isPickingMode = false;
    
    // Element references
    this.elements = {};
  }

  // ============ DOM Setup ============
  cacheElements(selectors) {
    Object.entries(selectors).forEach(([name, selector]) => {
      const el = document.querySelector(selector);
      if (el) {
        this.elements[name] = el;
      } else {
        console.warn(`UIController: Element not found for "${name}" (${selector})`);
      }
    });
  }

  // ============ Room Selection ============
  initRoomSelector() {
    const rooms = this.studio.getRoomList();
    const container = this.elements.roomSelector;
    
    if (!container) return;
    
    container.innerHTML = '';
    
    rooms.forEach(room => {
      const button = document.createElement('button');
      button.className = 'room-btn';
      button.textContent = room.name;
      button.dataset.roomId = room.id;
      button.setAttribute('aria-label', `Select ${room.name}`);
      
      button.addEventListener('click', () => this.selectRoom(room.id));
      container.appendChild(button);
    });

    // Select first room
    if (rooms.length > 0) {
      this.selectRoom(rooms[0].id);
    }
  }

  selectRoom(roomId) {
    this.studio.switchToRoom(roomId);
    
    // Update UI
    const buttons = this.elements.roomSelector?.querySelectorAll('.room-btn');
    buttons?.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.roomId === roomId);
    });
  }

  // ============ Material Library ============
  initMaterialLibrary() {
    const materials = this.studio.getMaterialLibrary();
    const container = this.elements.materialLibrary;
    
    if (!container) return;
    
    container.innerHTML = '';
    
    materials.forEach(material => {
      const card = document.createElement('div');
      card.className = 'material-card';
      card.dataset.materialId = material.id;
      card.setAttribute('aria-label', material.name);
      card.setAttribute('role', 'button');
      card.tabIndex = 0;

      card.innerHTML = `
        <div class="material-preview" style="background-color: ${material.color}; background-image: url('${material.textureUrl}');">
          <span class="material-label">${material.name}</span>
        </div>
      `;

      card.addEventListener('click', () => this.selectMaterial(material.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.selectMaterial(material.id);
        }
      });

      container.appendChild(card);
    });
  }

  selectMaterial(materialId) {
    this.currentSelectedMaterial = materialId;
    
    // Update UI
    const cards = this.elements.materialLibrary?.querySelectorAll('.material-card');
    cards?.forEach(card => {
      card.classList.toggle('selected', card.dataset.materialId === materialId);
    });

    // Show placement mode
    this.showPlacementMode();
  }

  // ============ Surface Selection & Placement ============
  showPlacementMode() {
    if (!this.currentSelectedMaterial) return;

    const material = this.studio.getMaterial(this.currentSelectedMaterial);
    const surfacePanel = this.elements.surfacePanel;
    
    if (!surfacePanel) return;

    surfacePanel.innerHTML = `
      <p>Place <strong>${material.name}</strong> on:</p>
      <div class="surface-options">
        <button class="surface-btn" data-surface="countertops" aria-label="Apply to countertops">
          <span class="surface-icon">🍳</span>
          <span>Countertops</span>
        </button>
        <button class="surface-btn" data-surface="backsplash" aria-label="Apply to backsplash">
          <span class="surface-icon">◼</span>
          <span>Backsplash</span>
        </button>
        <button class="surface-btn" data-surface="flooring" aria-label="Apply to flooring">
          <span class="surface-icon">⬜</span>
          <span>Flooring</span>
        </button>
        <button class="surface-btn" data-surface="accentWall" aria-label="Apply to accent wall">
          <span class="surface-icon">🌊</span>
          <span>Accent Wall</span>
        </button>
        <button class="action-btn cancel-btn" aria-label="Cancel placement">Cancel</button>
      </div>
    `;

    surfacePanel.classList.add('active');

    // Attach handlers
    surfacePanel.querySelectorAll('.surface-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const surface = btn.dataset.surface;
        this.placeMaterial(surface, this.currentSelectedMaterial);
      });
    });

    surfacePanel.querySelector('.cancel-btn').addEventListener('click', () => {
      surfacePanel.classList.remove('active');
      this.currentSelectedMaterial = null;
    });
  }

  placeMaterial(surface, materialId) {
    const success = this.studio.placeMaterial(surface, materialId);
    
    if (success) {
      this.updatePlacementUI(surface, materialId);
      this.elements.surfacePanel?.classList.remove('active');
      this.showSuccessMessage(`${this.studio.getMaterial(materialId).name} applied to ${surface}`);
    }
  }

  updatePlacementUI(surface, materialId) {
    const material = this.studio.getMaterial(materialId);
    const placementList = this.elements.placementList;
    
    if (!placementList) return;

    let item = placementList.querySelector(`[data-surface="${surface}"]`);
    
    if (!item) {
      item = document.createElement('div');
      item.className = 'placement-item';
      item.dataset.surface = surface;
      placementList.appendChild(item);
    }

    item.innerHTML = `
      <div class="placement-info">
        <span class="placement-surface">${this.formatSurfaceName(surface)}</span>
        <span class="placement-material">${material.name}</span>
      </div>
      <div class="placement-controls">
        <button class="mini-btn" title="Edit properties" aria-label="Edit ${surface} properties">⚙️</button>
        <button class="mini-btn remove-btn" title="Remove" aria-label="Remove ${surface}">✕</button>
      </div>
    `;

    // Remove handler
    item.querySelector('.remove-btn').addEventListener('click', () => {
      this.studio.removePlacement(surface);
      item.remove();
      this.showSuccessMessage(`${this.formatSurfaceName(surface)} removed`);
    });

    // Edit handler
    item.querySelector('[title="Edit properties"]').addEventListener('click', () => {
      this.showPropertyEditor(surface);
    });
  }

  // ============ Material Properties ============
  showPropertyEditor(surface) {
    const modal = document.createElement('div');
    modal.className = 'property-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <h3>${this.formatSurfaceName(surface)} Properties</h3>
        <div class="property-group">
          <label for="finish-${surface}">Finish:</label>
          <select id="finish-${surface}" class="property-select">
            <option value="polished">Polished</option>
            <option value="honed">Honed</option>
          </select>
        </div>
        <div class="property-group">
          <label for="gloss-${surface}">Gloss:</label>
          <select id="gloss-${surface}" class="property-select">
            <option value="glossy">Glossy</option>
            <option value="matte">Matte</option>
          </select>
        </div>
        <div class="modal-buttons">
          <button class="action-btn primary-btn" id="property-save">Save</button>
          <button class="action-btn" id="property-cancel">Cancel</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const finishSelect = modal.querySelector(`#finish-${surface}`);
    const glossSelect = modal.querySelector(`#gloss-${surface}`);

    // Pre-select current values
    const currentFinish = this.studio.getMaterialProperty(surface, 'finish');
    const currentGloss = this.studio.getMaterialProperty(surface, 'gloss');
    
    if (currentFinish) finishSelect.value = currentFinish;
    if (currentGloss) glossSelect.value = currentGloss;

    modal.querySelector('#property-save').addEventListener('click', () => {
      this.studio.setMaterialProperty(surface, 'finish', finishSelect.value);
      this.studio.setMaterialProperty(surface, 'gloss', glossSelect.value);
      modal.remove();
      this.showSuccessMessage('Properties updated');
    });

    modal.querySelector('#property-cancel').addEventListener('click', () => {
      modal.remove();
    });

    // Click outside to close
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });
  }

  // ============ Lighting Controls ============
  initLightingControls() {
    const dayBtn = this.elements.lightingDay;
    const nightBtn = this.elements.lightingNight;
    
    if (dayBtn) {
      dayBtn.addEventListener('click', () => this.setLighting('day'));
    }
    if (nightBtn) {
      nightBtn.addEventListener('click', () => this.setLighting('night'));
    }
  }

  setLighting(mode) {
    this.studio.setLightingMode(mode);
    
    // Update UI
    const buttons = document.querySelectorAll('[data-lighting]');
    buttons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lighting === mode);
    });
  }

  // ============ Design Management ============
  initDesignControls() {
    const saveBtn = this.elements.saveDesignBtn;
    const loadBtn = this.elements.loadDesignBtn;
    const resetBtn = this.elements.resetDesignBtn;
    const exportBtn = this.elements.exportBtn;

    if (saveBtn) {
      saveBtn.addEventListener('click', () => this.promptSaveDesign());
    }
    if (loadBtn) {
      loadBtn.addEventListener('click', () => this.showLoadDesignModal());
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.confirmResetDesign());
    }
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportDesign());
    }
  }

  promptSaveDesign() {
    const name = prompt('Design name:', `Design ${new Date().toLocaleDateString()}`);
    if (name) {
      const design = this.studio.saveDesign(name);
      if (design) {
        this.showSuccessMessage(`Design saved: ${name}`);
      }
    }
  }

  showLoadDesignModal() {
    const designs = this.studio.getAllSavedDesigns();
    
    if (designs.length === 0) {
      alert('No saved designs');
      return;
    }

    const modal = document.createElement('div');
    modal.className = 'design-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <h3>Load Design</h3>
        <div class="designs-list">
          ${designs.map((design, i) => `
            <div class="design-item">
              <div class="design-info">
                <strong>${design.name}</strong>
                <small>${new Date(design.timestamp).toLocaleString()}</small>
              </div>
              <div class="design-actions">
                <button class="mini-btn load-design-btn" data-index="${i}">Load</button>
                <button class="mini-btn delete-design-btn" data-index="${i}">Delete</button>
              </div>
            </div>
          `).join('')}
        </div>
        <button class="action-btn" id="close-modal">Close</button>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelectorAll('.load-design-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.studio.loadDesign(parseInt(btn.dataset.index));
        modal.remove();
        this.updateUIAfterLoad();
        this.showSuccessMessage('Design loaded');
      });
    });

    modal.querySelectorAll('.delete-design-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Delete this design?')) {
          this.studio.deleteDesign(parseInt(btn.dataset.index));
          modal.remove();
          this.showLoadDesignModal();
        }
      });
    });

    modal.querySelector('#close-modal').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });
  }

  updateUIAfterLoad() {
    const placements = this.studio.getPlacements();
    const placementList = this.elements.placementList;
    
    if (placementList) {
      placementList.innerHTML = '';
      Object.entries(placements).forEach(([surface, materialId]) => {
        if (materialId) {
          this.updatePlacementUI(surface, materialId);
        }
      });
    }
  }

  confirmResetDesign() {
    if (confirm('Reset all placements? This cannot be undone.')) {
      this.studio.resetDesign();
      this.elements.placementList.innerHTML = '';
      this.showSuccessMessage('Design reset');
    }
  }

  exportDesign() {
    const canvas = document.querySelector('canvas');
    if (!canvas) {
      alert('No 3D view available for export');
      return;
    }

    // Export PNG
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `granite-design-${Date.now()}.png`;
    link.click();

    // Also export JSON
    const json = this.studio.exportDesignJSON();
    const jsonLink = document.createElement('a');
    jsonLink.href = 'data:application/json,' + encodeURIComponent(json);
    jsonLink.download = `granite-design-${Date.now()}.json`;
    jsonLink.click();

    this.showSuccessMessage('Design exported as PNG and JSON');
  }

  // ============ Utility Methods ============
  formatSurfaceName(surface) {
    const names = {
      countertops: 'Countertops',
      backsplash: 'Backsplash',
      flooring: 'Flooring',
      accentWall: 'Accent Wall'
    };
    return names[surface] || surface;
  }

  showSuccessMessage(message) {
    const toast = document.createElement('div');
    toast.className = 'toast toast-success';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ============ Initialization ============
  init() {
    this.initRoomSelector();
    this.initMaterialLibrary();
    this.initLightingControls();
    this.initDesignControls();

    // Listen to studio events
    this.studio.on('placement:changed', (data) => {
      this.updatePlacementUI(data.surface, data.materialId);
    });

    this.studio.on('room:changed', () => {
      this.showSuccessMessage(`Room changed`);
    });
  }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { UIController };
}
