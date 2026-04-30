# EMPORIUM Granite Design Studio

A professional, reusable 3D granite/stone design studio framework built with Three.js. This is a **production-ready implementation** for EMPORIUM with a **reusable framework** that can be deployed to any granite/stone company website.

---

## 🎯 Features

### Core Capabilities
- ✅ **4 Room Templates**: Kitchen, Bathroom, Dining Room, Laundry Room
- ✅ **6 Premium Granites**: Purple Amethyst, Rose Gold, Ocean Blue, Forest Green, Midnight Black, Champagne Gold
- ✅ **4 Surfaces**: Countertops, Backsplash, Flooring, Accent Walls
- ✅ **Material Properties**: Finish (polished/honed), Gloss (glossy/matte)
- ✅ **Interactive 3D**: Drag, rotate, zoom with smooth 60fps rendering
- ✅ **Lighting Modes**: Day/Night simulation with realistic lighting
- ✅ **Design Management**: Save, load, reset, export as PNG + JSON
- ✅ **Responsive**: Works on desktop, tablet, and mobile
- ✅ **Accessible**: Keyboard controls, ARIA labels, focus indicators

### Quality Standards
- 📦 **Modular Architecture**: Framework + Config separation
- 🎨 **Branded Theme**: EMPORIUM-specific styling with elegant aesthetics
- 🔒 **No Dependencies**: Pure JavaScript, Three.js only
- 📱 **Mobile-Optimized**: Touch controls, responsive layout
- ⚡ **Optimized**: Lazy loading, efficient scene management
- 📚 **Well-Documented**: Code comments and external guides

---

## 📁 Project Structure

```
design-studio/
├── index.html                 # Main entry point (EMPORIUM branded)
│
├── js/
│   ├── studio-core.js         # ⭐ Reusable framework (no branding)
│   ├── three-utils.js         # Three.js helpers
│   ├── ui-controller.js       # UI state & interactions
│   └── emporium-config.js     # EMPORIUM-specific configuration
│
├── styles/
│   ├── studio.css             # Core framework styles
│   └── emporium-theme.css     # EMPORIUM branding & overrides
│
├── assets/
│   ├── textures/              # Granite texture images (2K-4K)
│   └── models/                # Optional: Pre-built 3D models
│
└── README.md                  # This file
```

### Architecture Layers

**Layer 1: Framework** (`studio-core.js`)
- `StudioCore` - Main orchestrator
- `EventBus` - Cross-component communication
- `MaterialManager` - Product catalog
- `RoomManager` - Room data
- `DesignState` - Current state management

**Layer 2: 3D Engine** (`three-utils.js`)
- `ThreeJSSetup` - Scene initialization
- Room model builders (Kitchen, Bathroom, etc.)
- Lighting setup
- Texture & material creation

**Layer 3: UI** (`ui-controller.js`)
- `UIController` - Event handling
- Room selection UI
- Material library rendering
- Design management flows

**Layer 4: Integration** (`emporium-config.js` + `index.html`)
- Brand configuration
- Product definitions
- UI element mapping

---

## 🚀 Getting Started

### Installation

1. **Copy to your site**:
   ```bash
   cp -r design-studio /path/to/emporium-home/
   ```

2. **Set up textures**:
   - Add granite texture JPGs to `assets/textures/`
   - Update `emporium-config.js` texture URLs if needed

3. **Integrate with main site**:
   ```html
   <!-- Add link from main EMPORIUM site -->
   <a href="/design-studio/">Launch Design Studio</a>
   ```

4. **Update back link** (in `index.html`):
   ```javascript
   // Change this to point to your main site
   <a href="/" id="back-link" class="emporium-back-button">← Back to EMPORIUM</a>
   ```

### Quick Demo

```bash
# Serve locally (requires HTTP server)
python3 -m http.server 8000
# Visit: http://localhost:8000/design-studio/
```

---

## 🎛️ Configuration

All brand-specific settings are in `js/emporium-config.js`:

### Materials
```javascript
materials: [
  {
    id: 'purple-amethyst',
    name: 'Purple Amethyst',
    description: 'Luxurious deep purple with silver veining',
    color: '#5a3a6b',
    textureUrl: '/assets/textures/purple-amethyst.jpg',
    category: 'premium',
    price: 85
  },
  // ... more materials
]
```

### Rooms
```javascript
rooms: [
  {
    id: 'kitchen',
    name: 'Kitchen',
    description: 'Classic kitchen with countertops and backsplash',
    surfaces: ['countertops', 'backsplash', 'flooring']
  },
  // ... more rooms
]
```

### UI Selectors
```javascript
ui: {
  containerSelector: '#studio-container',
  roomSelectorSelector: '#room-selector',
  materialLibrarySelector: '#material-library',
  // ... etc
}
```

### Theme Colors
```javascript
theme: {
  primaryColor: '#ffffff',
  secondaryColor: '#d4af37',        // Gold
  backgroundColor: '#0a0a0a',       // Dark
  accentColor: '#c17a69',           // Rose
  textColor: '#ffffff',
  fontFamily: '"Noto Serif", serif'
}
```

---

## 🔄 Using the Framework for Other Websites

The framework is **100% reusable**. Here's how to adapt it:

### Step 1: Create New Config
```javascript
// Create your-brand-config.js
const YOUR_BRAND_CONFIG = {
  brand: 'Your Company',
  storageKey: 'your-company-designs',
  materials: [
    // Your stone products
  ],
  rooms: [
    // Your room templates
  ],
  theme: {
    // Your colors
  }
};
```

### Step 2: Create Brand Stylesheet
```css
/* your-brand-theme.css */
:root {
  --primary-color: #yourcolor;
  --accent-color: #youraccent;
  /* ... */
}
```

### Step 3: Update HTML
```html
<!-- your-index.html -->
<link rel="stylesheet" href="styles/studio.css">
<link rel="stylesheet" href="styles/your-brand-theme.css">

<script src="js/studio-core.js"></script>
<script src="js/three-utils.js"></script>
<script src="js/ui-controller.js"></script>
<script src="js/your-brand-config.js"></script>
<!-- Initialize with YOUR_BRAND_CONFIG instead of EMPORIUM_CONFIG -->
```

### Step 4: Customize (Optional)
- Modify room layouts in `three-utils.js`
- Add custom material properties
- Extend `UIController` for brand-specific flows

**That's it!** The framework adapts to any brand/product.

---

## 🎨 Customization Guide

### Adding New Granite Types

1. **Add texture**: Place `your-granite.jpg` in `assets/textures/`
2. **Update config** in `emporium-config.js`:
   ```javascript
   {
     id: 'your-granite',
     name: 'Your Granite Name',
     description: 'Description',
     color: '#hexcode',
     textureUrl: '/assets/textures/your-granite.jpg',
     category: 'premium',
     price: 90
   }
   ```
3. Save and reload - it's live!

### Adding New Rooms

1. **Create room model** in `js/three-utils.js`:
   ```javascript
   createYourRoom(config = {}) {
     const group = new THREE.Group();
     // Add floor, walls, surfaces...
     return group;
   }
   ```

2. **Add to config**:
   ```javascript
   rooms: [
     {
       id: 'your-room',
       name: 'Your Room',
       surfaces: ['countertops', 'backsplash', ...]
     }
   ]
   ```

3. **Update room switcher** in `index.html`:
   ```javascript
   const models = {
     kitchen: () => this.three.createKitchenRoom(),
     your-room: () => this.three.createYourRoom()
   };
   ```

### Changing Colors & Fonts

Edit `emporium-theme.css` (or your brand theme):
```css
:root {
  --emporium-primary: #newcolor;
  --emporium-gold: #newgold;
  --emporium-font-serif: 'Your Font', serif;
}
```

All components automatically adapt.

---

## 🔧 API Reference

### StudioCore

**Main orchestrator for the design system.**

```javascript
// Initialize
const studio = new StudioCore(config);

// Rooms
studio.getRoomList();                    // Get all rooms
studio.switchToRoom(roomId);             // Change room
studio.getCurrentRoom();                 // Get current room

// Materials
studio.getMaterialLibrary();             // Get all materials
studio.getMaterial(id);                  // Get specific material

// Placements
studio.placeMaterial(surface, materialId);  // Apply material
studio.removePlacement(surface);            // Remove material
studio.getPlacements();                     // Get current placements

// Properties
studio.setMaterialProperty(surface, prop, value);
studio.getMaterialProperty(surface, prop);

// Lighting
studio.setLightingMode('day' | 'night');
studio.getLightingMode();

// Design State
studio.getDesignState();                 // JSON snapshot
studio.saveDesign(name);                 // Save to localStorage
studio.loadDesign(index);                // Restore design
studio.getAllSavedDesigns();             // List saved designs
studio.deleteDesign(index);              // Remove design
studio.resetDesign();                    // Clear all placements

// Export
studio.exportDesignJSON();               // Get JSON string
studio.generateDesignCode();             // Create share code

// Events
studio.on(event, callback);
studio.off(event, callback);
studio.emit(event, data);
```

**Events**:
- `room:changed` - Room switched
- `placement:changed` - Material applied
- `placement:removed` - Material removed
- `lighting:changed` - Lighting mode changed
- `design:saved` - Design saved
- `design:loaded` - Design loaded
- `design:reset` - Design reset

### ThreeJSSetup

**3D scene and rendering management.**

```javascript
const three = new ThreeJSSetup(container, config);

// Initialization
three.initScene();        // Create scene, camera, renderer
three.setupLighting();    // Add lights
three.startRenderLoop(onFrame);  // Begin rendering
three.stopRenderLoop();   // Stop rendering

// Scene Management
three.scene;              // THREE.Scene
three.camera;             // THREE.Camera
three.renderer;           // THREE.WebGLRenderer

// Rooms
three.createKitchenRoom();
three.createBathroomRoom();
three.createDiningRoom();
three.createLaundryRoom();

// Materials
three.createGraniteMaterial(textureUrl, options);
three.createPlainMaterial(color, options);

// Lighting
three.setLightingMode('day' | 'night');

// Cleanup
three.dispose();
```

### UIController

**User interface state and interactions.**

```javascript
const ui = new UIController(studioCore, config);

// Setup
ui.cacheElements(selectors);   // Map DOM elements
ui.init();                      // Initialize all UI

// Room Selection
ui.initRoomSelector();
ui.selectRoom(roomId);

// Materials
ui.initMaterialLibrary();
ui.selectMaterial(materialId);

// Placement
ui.placeMaterial(surface, materialId);
ui.updatePlacementUI(surface, materialId);

// Properties
ui.showPropertyEditor(surface);

// Design Management
ui.promptSaveDesign();
ui.showLoadDesignModal();
ui.updateUIAfterLoad();

// Utilities
ui.showSuccessMessage(message);
ui.formatSurfaceName(surface);
```

---

## 📊 Design Export Format

Designs are saved as JSON with this structure:

```json
{
  "placements": {
    "countertops": "purple-amethyst",
    "backsplash": "rose-gold",
    "flooring": "midnight-black",
    "accentWall": null
  },
  "currentRoom": "kitchen",
  "lightingMode": "day",
  "showMeasurements": false,
  "materialProperties": {
    "countertops": { "finish": "polished", "gloss": "glossy" },
    "backsplash": { "finish": "polished", "gloss": "glossy" },
    "flooring": { "finish": "honed", "gloss": "matte" },
    "accentWall": { "finish": "polished", "gloss": "glossy" }
  },
  "timestamp": 1704067200000,
  "version": "1.0"
}
```

**Usage**:
- **PNG Export**: `canvas.toDataURL('image/png')`
- **JSON Export**: `studio.exportDesignJSON()`
- **Share Code**: `studio.generateDesignCode()` (base64 encoded)

---

## ♿ Accessibility

The studio includes:
- ✅ Keyboard navigation (Tab, Enter, Space)
- ✅ ARIA labels on all interactive elements
- ✅ Focus indicators (gold outline)
- ✅ Color contrast compliance (WCAG AA)
- ✅ Reduced motion support
- ✅ Touch-friendly buttons (min 44x44px)

**Test with**:
- Screen readers (NVDA, JAWS, VoiceOver)
- Keyboard-only navigation
- High contrast mode
- Mobile/touch devices

---

## 🚦 Performance

**Optimization Techniques**:
- Shadow map caching (2048x2048)
- Efficient material reuse
- Single render loop
- Minimal DOM manipulation
- Local storage for designs (no server calls)
- Lazy texture loading

**Browser Support**:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Chrome/Safari

**Target Performance**:
- 60 FPS on modern devices
- <3s initial load
- <100ms interaction response

---

## 🐛 Debugging

Enable console output:
```javascript
// In browser console
window.studioApp.studio.emit('test-event', {});

// View current state
console.log(window.studioApp.studio.getDesignState());

// Inspect scene
console.log(window.studioApp.three.scene);
```

**Common Issues**:
1. **Textures not loading**: Check file paths in `emporium-config.js`
2. **UI not responding**: Verify CSS is loaded (`studio.css` + theme)
3. **Black screen**: Check Three.js errors in console
4. **Poor performance**: Reduce texture resolution or use Night mode

---

## 📝 License & Attribution

**Framework**: Available for EMPORIUM and partners
**Third-party**:
- Three.js (MIT)
- Noto Serif Font (OFL)

---

## 🤝 Support & Updates

**For EMPORIUM Integration**:
- Update `emporium-config.js` with new products
- Replace textures in `assets/textures/`
- Customize colors in `emporium-theme.css`

**For Other Implementations**:
1. Copy entire `design-studio/` folder
2. Create your own `your-brand-config.js`
3. Create your own `your-brand-theme.css`
4. Update `index.html` to reference your config
5. Add your textures and products

---

## ✨ Future Enhancements

Planned features:
- [ ] Measurement overlay & export
- [ ] Design comparison (side-by-side)
- [ ] Social sharing (Pinterest, Instagram)
- [ ] Email design quotes
- [ ] AR preview (WebXR)
- [ ] Multi-surface drag-and-drop
- [ ] Custom room templates
- [ ] Material pricing integration
- [ ] Analytics & heatmaps
- [ ] Real-time collaboration

---

**Built with care by EMPORIUM Design Team** 🎨

Questions? Check the code comments or review the architecture above.
