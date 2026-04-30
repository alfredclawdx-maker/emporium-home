/**
 * GraniteStudio Core Framework
 * ============================
 * Reusable 3D design studio framework for granite/stone products.
 * Framework is BRAND-AGNOSTIC - all branding and config happens in implementation layer.
 * 
 * Architecture:
 * - StudioCore: Main orchestrator (scene, state, events)
 * - RoomManager: Room data and switching
 * - MaterialManager: Product catalog and material properties
 * - DesignState: Current design state (selected materials, placements)
 * - EventBus: Cross-component communication
 * 
 * @version 1.0.0
 */

class EventBus {
  constructor() {
    this.events = {};
  }

  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  off(event, callback) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
  }

  emit(event, data) {
    if (!this.events[event]) return;
    this.events[event].forEach(callback => callback(data));
  }
}

class MaterialManager {
  constructor(config) {
    this.config = config;
    this.materials = new Map();
    this.loadMaterials();
  }

  loadMaterials() {
    if (this.config.materials && Array.isArray(this.config.materials)) {
      this.config.materials.forEach(material => {
        this.materials.set(material.id, material);
      });
    }
  }

  getMaterial(id) {
    return this.materials.get(id);
  }

  getAllMaterials() {
    return Array.from(this.materials.values());
  }

  getMaterialsByCategory(category) {
    return this.getAllMaterials().filter(m => m.category === category);
  }

  validateMaterial(id) {
    return this.materials.has(id);
  }
}

class RoomManager {
  constructor(config) {
    this.config = config;
    this.rooms = new Map();
    this.currentRoom = null;
    this.loadRooms();
  }

  loadRooms() {
    if (this.config.rooms && Array.isArray(this.config.rooms)) {
      this.config.rooms.forEach(room => {
        this.rooms.set(room.id, room);
      });
      // Set first room as default
      if (this.rooms.size > 0) {
        this.currentRoom = Array.from(this.rooms.keys())[0];
      }
    }
  }

  getRoom(id) {
    return this.rooms.get(id);
  }

  getCurrentRoom() {
    return this.currentRoom ? this.rooms.get(this.currentRoom) : null;
  }

  switchRoom(id) {
    if (this.rooms.has(id)) {
      this.currentRoom = id;
      return true;
    }
    return false;
  }

  getAllRooms() {
    return Array.from(this.rooms.values());
  }
}

class DesignState {
  constructor() {
    this.placements = {
      countertops: null,
      backsplash: null,
      flooring: null,
      accentWall: null
    };
    this.currentRoom = null;
    this.lightingMode = 'day'; // 'day' or 'night'
    this.showMeasurements = false;
    this.materialProperties = {
      countertops: { finish: 'polished', gloss: 'glossy' },
      backsplash: { finish: 'polished', gloss: 'glossy' },
      flooring: { finish: 'honed', gloss: 'matte' },
      accentWall: { finish: 'polished', gloss: 'glossy' }
    };
  }

  setPlacement(surface, materialId) {
    if (this.placements.hasOwnProperty(surface)) {
      this.placements[surface] = materialId;
      return true;
    }
    return false;
  }

  getPlacement(surface) {
    return this.placements[surface];
  }

  setMaterialProperty(surface, property, value) {
    if (this.materialProperties[surface]) {
      this.materialProperties[surface][property] = value;
      return true;
    }
    return false;
  }

  getMaterialProperty(surface, property) {
    return this.materialProperties[surface]?.[property];
  }

  setLightingMode(mode) {
    if (['day', 'night'].includes(mode)) {
      this.lightingMode = mode;
      return true;
    }
    return false;
  }

  toJSON() {
    return {
      placements: this.placements,
      currentRoom: this.currentRoom,
      lightingMode: this.lightingMode,
      showMeasurements: this.showMeasurements,
      materialProperties: this.materialProperties,
      timestamp: Date.now(),
      version: '1.0'
    };
  }

  fromJSON(data) {
    if (data.placements) this.placements = data.placements;
    if (data.currentRoom) this.currentRoom = data.currentRoom;
    if (data.lightingMode) this.lightingMode = data.lightingMode;
    if (data.showMeasurements !== undefined) this.showMeasurements = data.showMeasurements;
    if (data.materialProperties) this.materialProperties = data.materialProperties;
    return this;
  }

  reset() {
    this.placements = {
      countertops: null,
      backsplash: null,
      flooring: null,
      accentWall: null
    };
    this.lightingMode = 'day';
    this.showMeasurements = false;
  }
}

class StudioCore {
  constructor(config) {
    // Validate required config
    if (!config || typeof config !== 'object') {
      throw new Error('StudioCore: config object required');
    }

    this.config = config;
    this.eventBus = new EventBus();
    this.materials = new MaterialManager(config);
    this.rooms = new RoomManager(config);
    this.designState = new DesignState();
    
    // Scene management (delegated to renderer)
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.currentRoomModel = null;
    
    // Storage key
    this.storageKey = config.storageKey || 'granite-studio-design';
    
    // Callbacks
    this.onRoomChange = null;
    this.onPlacementChange = null;
    this.onStateChange = null;
  }

  // ============ Room Management ============
  getRoomList() {
    return this.rooms.getAllRooms();
  }

  switchToRoom(roomId) {
    if (this.rooms.switchRoom(roomId)) {
      const room = this.rooms.getCurrentRoom();
      this.designState.currentRoom = roomId;
      this.eventBus.emit('room:changed', { roomId, room });
      if (this.onRoomChange) this.onRoomChange(roomId, room);
      return true;
    }
    return false;
  }

  getCurrentRoom() {
    return this.rooms.getCurrentRoom();
  }

  // ============ Material Management ============
  getMaterialLibrary() {
    return this.materials.getAllMaterials();
  }

  getMaterial(id) {
    return this.materials.getMaterial(id);
  }

  // ============ Placement Management ============
  placeMaterial(surface, materialId) {
    // Validate inputs
    if (!['countertops', 'backsplash', 'flooring', 'accentWall'].includes(surface)) {
      console.error(`Invalid surface: ${surface}`);
      return false;
    }

    if (!this.materials.validateMaterial(materialId)) {
      console.error(`Invalid material: ${materialId}`);
      return false;
    }

    // Update state
    this.designState.setPlacement(surface, materialId);
    
    // Emit events
    this.eventBus.emit('placement:changed', { surface, materialId });
    if (this.onPlacementChange) {
      this.onPlacementChange(surface, materialId);
    }

    return true;
  }

  removePlacement(surface) {
    this.designState.setPlacement(surface, null);
    this.eventBus.emit('placement:removed', { surface });
    return true;
  }

  getPlacements() {
    return this.designState.placements;
  }

  // ============ Material Properties ============
  setMaterialProperty(surface, property, value) {
    if (this.designState.setMaterialProperty(surface, property, value)) {
      this.eventBus.emit('property:changed', { surface, property, value });
      return true;
    }
    return false;
  }

  getMaterialProperty(surface, property) {
    return this.designState.getMaterialProperty(surface, property);
  }

  // ============ Lighting ============
  setLightingMode(mode) {
    if (this.designState.setLightingMode(mode)) {
      this.eventBus.emit('lighting:changed', { mode });
      return true;
    }
    return false;
  }

  getLightingMode() {
    return this.designState.lightingMode;
  }

  // ============ Design State ============
  getDesignState() {
    return this.designState.toJSON();
  }

  saveDesign(name) {
    const design = {
      name: name || `Design ${new Date().toLocaleString()}`,
      ...this.designState.toJSON()
    };

    try {
      const existing = this.getAllSavedDesigns();
      existing.push(design);
      localStorage.setItem(this.storageKey, JSON.stringify(existing));
      this.eventBus.emit('design:saved', design);
      return design;
    } catch (e) {
      console.error('Failed to save design:', e);
      return null;
    }
  }

  loadDesign(index) {
    try {
      const designs = this.getAllSavedDesigns();
      if (designs[index]) {
        const design = designs[index];
        this.designState.fromJSON(design);
        this.eventBus.emit('design:loaded', design);
        return design;
      }
    } catch (e) {
      console.error('Failed to load design:', e);
    }
    return null;
  }

  getAllSavedDesigns() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to read saved designs:', e);
      return [];
    }
  }

  deleteDesign(index) {
    try {
      const existing = this.getAllSavedDesigns();
      existing.splice(index, 1);
      localStorage.setItem(this.storageKey, JSON.stringify(existing));
      this.eventBus.emit('design:deleted', { index });
      return true;
    } catch (e) {
      console.error('Failed to delete design:', e);
      return false;
    }
  }

  resetDesign() {
    this.designState.reset();
    this.eventBus.emit('design:reset');
  }

  // ============ Export & Sharing ============
  exportDesignJSON() {
    return JSON.stringify(this.designState.toJSON(), null, 2);
  }

  generateDesignCode() {
    const state = this.designState.toJSON();
    // Simple hash-based code for sharing
    const code = btoa(JSON.stringify(state)).slice(0, 12).toUpperCase();
    return code;
  }

  // ============ 3D Scene Integration ============
  setSceneReference(scene, camera, renderer) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
  }

  // ============ Event System ============
  on(event, callback) {
    this.eventBus.on(event, callback);
  }

  off(event, callback) {
    this.eventBus.off(event, callback);
  }

  emit(event, data) {
    this.eventBus.emit(event, data);
  }

  // ============ Validation ============
  isValidConfig(config) {
    return config && 
           config.materials && Array.isArray(config.materials) &&
           config.rooms && Array.isArray(config.rooms);
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    StudioCore,
    EventBus,
    MaterialManager,
    RoomManager,
    DesignState
  };
}
