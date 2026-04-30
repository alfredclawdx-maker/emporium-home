# Implementation Guide: Adapting the Framework for Your Brand

This guide explains how to take the reusable GraniteStudio framework and adapt it for any granite/stone company website.

---

## Overview

The framework separates **generic code** from **brand-specific configuration**:

```
Framework Layer (Reusable)         Brand Layer (Customizable)
────────────────────────────────   ─────────────────────────────
✓ studio-core.js                   ✓ your-brand-config.js
✓ three-utils.js                   ✓ your-brand-theme.css
✓ ui-controller.js                 ✓ index.html (updated)
✓ studio.css
```

You only need to create/modify the **Brand Layer** files.

---

## Step-by-Step Implementation

### Phase 1: Folder Setup

```bash
# Copy the framework to your project
cp -r design-studio /path/to/your-site/

# Your structure should look like:
your-site/
└── design-studio/
    ├── index.html (keep as is, will customize later)
    ├── js/
    │   ├── studio-core.js (UNCHANGED)
    │   ├── three-utils.js (UNCHANGED)
    │   ├── ui-controller.js (UNCHANGED)
    │   ├── emporium-config.js (RENAME to your-brand-config.js)
    │   └── [new] your-brand-config.js
    ├── styles/
    │   ├── studio.css (UNCHANGED)
    │   ├── emporium-theme.css (RENAME to your-brand-theme.css)
    │   └── [new] your-brand-theme.css
    ├── assets/
    │   ├── textures/ (add your stone textures)
    │   └── models/
    └── README.md
```

### Phase 2: Create Brand Configuration

Create `js/your-brand-config.js`:

```javascript
/**
 * [Your Company] Granite Design Studio Configuration
 */

const YOUR_BRAND_CONFIG = {
  // Brand Identity
  brand: 'Your Company Name',
  storageKey: 'your-company-designs',

  // Your Stone Products (Update these!)
  materials: [
    {
      id: 'stone-1',
      name: 'Your Stone Name',
      description: 'Description of the stone',
      color: '#hexcolor',  // Fallback color if texture unavailable
      textureUrl: '/design-studio/assets/textures/your-stone.jpg',
      category: 'premium',
      price: 95
    },
    {
      id: 'stone-2',
      name: 'Another Stone',
      description: 'Another description',
      color: '#hexcolor2',
      textureUrl: '/design-studio/assets/textures/another-stone.jpg',
      category: 'classic',
      price: 85
    },
    // Add more stones matching your catalog
  ],

  // Your Rooms (Update these!)
  rooms: [
    {
      id: 'kitchen',
      name: 'Kitchen',
      description: 'Kitchen with countertops and backsplash',
      surfaces: ['countertops', 'backsplash', 'flooring']
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      description: 'Bathroom with vanity',
      surfaces: ['countertops', 'backsplash']
    },
    // Add your room types
  ],

  // UI Element Selectors (Usually don't change)
  ui: {
    containerSelector: '#studio-container',
    roomSelectorSelector: '#room-selector',
    materialLibrarySelector: '#material-library',
    surfacePanelSelector: '#surface-panel',
    placementListSelector: '#placement-list',
    lightingDaySelector: '#lighting-day',
    lightingNightSelector: '#lighting-night',
    saveBtnSelector: '#save-design',
    loadBtnSelector: '#load-design',
    resetBtnSelector: '#reset-design',
    exportBtnSelector: '#export-design'
  },

  // Three.js Scene Config (Usually don't change)
  scene: {
    backgroundColor: 0x0a0a0a,
    cameraFOV: 75,
    shadowMapSize: 2048,
    enableFog: true
  },

  // Texture Config (Usually don't change)
  textures: {
    textureBasePath: '/design-studio/assets/textures/',
    repeatScale: 2,
    normalScale: 1
  },

  // Feature Flags
  features: {
    enableLightingModes: true,
    enableMeasurements: false,
    enablePropertyEditor: true,
    enableDesignSaving: true,
    enableDesignExport: true,
    enableSocialShare: false,
    enableMobileControls: true
  },

  // Localization (Update your company name/messaging)
  i18n: {
    language: 'en',
    messages: {
      welcome: 'Welcome to [Your Company] Design Studio',
      selectRoom: 'Select a room',
      selectMaterial: 'Choose your stone',
      placeMaterial: 'Click on a surface to apply',
      designSaved: 'Design saved successfully',
      designLoaded: 'Design loaded',
      exportSuccess: 'Design exported',
      noDesigns: 'No saved designs yet'
    }
  },

  // Performance
  performance: {
    targetFPS: 60,
    enableOptimizations: true,
    maxTextureResolution: 2048
  },

  // Brand Theme (IMPORTANT: Customize your colors!)
  theme: {
    primaryColor: '#ffffff',          // Main text
    secondaryColor: '#yourcolor1',    // Accent color (like gold for EMPORIUM)
    backgroundColor: '#0a0a0a',       // Dark background
    accentColor: '#yourcolor2',       // Call-to-action color
    textColor: '#ffffff',             // Text on dark
    fontFamily: '"Your Font", serif'  // Your brand font
  }
};

// Export for use in index.html
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { YOUR_BRAND_CONFIG };
}
```

### Phase 3: Create Brand Theme

Create `styles/your-brand-theme.css`:

```css
/**
 * [Your Company] Theme Stylesheet
 */

@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@400;500;600;700&display=swap');

:root {
  /* Brand Colors */
  --brand-primary: #ffffff;
  --brand-accent1: #yourcolor1;
  --brand-accent2: #yourcolor2;
  --brand-dark: #0a0a0a;
  --brand-text: #ffffff;
  --brand-border: #333333;
  --brand-font: 'Your Font', serif;

  /* Shadows */
  --brand-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
  --brand-shadow-md: 0 4px 16px rgba(0, 0, 0, 0.4);
  --brand-shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.5);

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
}

/* Brand Header */
.brand-header {
  background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
  border-bottom: 2px solid var(--brand-accent1);
  padding: var(--spacing-lg);
}

.brand-logo-text {
  font-family: var(--brand-font);
  font-size: 1.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: var(--brand-accent1);
  text-transform: uppercase;
}

/* Section Titles */
.section-title {
  color: var(--brand-accent1);
  font-family: var(--brand-font);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom-color: var(--brand-border);
}

/* Action Buttons */
.action-btn {
  background: linear-gradient(135deg, var(--brand-accent2) 0%, #darker-version 100%);
  font-family: var(--brand-font);
  font-weight: 600;
}

.action-btn:hover {
  box-shadow: 0 0 10px rgba(your-r, your-g, your-b, 0.2);
}

.action-btn.primary-btn {
  background: var(--brand-accent1);
  color: #000000;
}

/* Material Cards */
.material-card {
  box-shadow: var(--brand-shadow-sm);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.material-card.selected {
  box-shadow: inset 0 0 0 2px var(--brand-accent1);
}

/* Room Buttons */
.room-btn {
  background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
  border: 2px solid var(--brand-border);
}

.room-btn.active {
  background: linear-gradient(135deg, var(--brand-accent2) 0%, #darker 100%);
  border-color: var(--brand-accent2);
}

/* Placement Items */
.placement-item {
  border-left: 3px solid var(--brand-accent2);
}

.placement-surface {
  color: var(--brand-accent1);
  text-transform: uppercase;
}

/* Customize more as needed */
```

### Phase 4: Update HTML

Update `index.html`:

```html
<!-- Change these lines -->

<!-- Add your brand stylesheets -->
<link rel="stylesheet" href="styles/studio.css">
<link rel="stylesheet" href="styles/your-brand-theme.css">  <!-- ← Change this -->

<!-- Update header -->
<div class="emporium-header" id="header" style="display: none;">
  <div class="emporium-logo">
    <div>
      <div class="emporium-logo-text">YOUR COMPANY</div>  <!-- ← Change this -->
      <div class="emporium-logo-subtitle">Design Studio</div>
    </div>
  </div>
  ...
</div>

<!-- Update script references -->
<script src="js/emporium-config.js"></script>  <!-- ← Change to your-brand-config.js -->

<!-- In the initialization script section -->
<script>
  class EmpyriumApp {  // ← You can rename this
    // ... no changes needed here usually
    
    initialize() {
      // Change EMPORIUM_CONFIG to YOUR_BRAND_CONFIG
      this.studio = new StudioCore(YOUR_BRAND_CONFIG);  // ← Change this
      // Rest stays the same
    }
  }
</script>
```

### Phase 5: Add Your Textures

1. **Prepare textures**:
   - Get 2K or 4K JPGs of your stone products
   - Name them to match your config IDs (e.g., `stone-1.jpg`)
   - Save to `assets/textures/`

2. **Update texture paths** in your `your-brand-config.js`:
   ```javascript
   textureUrl: '/design-studio/assets/textures/your-stone.jpg'
   ```

3. **Optional**: Create normal maps for better lighting
   - Add to config with `normalMap` property
   - Update `three-utils.js` if using them

### Phase 6: Customize Rooms (Optional)

If you want different room layouts:

1. **Create new room method** in `js/three-utils.js`:
   ```javascript
   createYourCustomRoom(config = {}) {
     const group = new THREE.Group();
     
     // Add floor
     const floor = new THREE.Mesh(floorGeom, floorMat);
     group.add(floor);
     
     // Add walls, counters, etc.
     
     return group;
   }
   ```

2. **Add to room creator** in `index.html`:
   ```javascript
   createRoomModel(roomId) {
     const models = {
       kitchen: () => this.three.createKitchenRoom(),
       'your-room': () => this.three.createYourCustomRoom()  // ← Add this
     };
     return (models[roomId] || models.kitchen)();
   }
   ```

3. **Update config** with new room

---

## Checklist

Before launching:

- [ ] Created `your-brand-config.js` with your stones and rooms
- [ ] Created `your-brand-theme.css` with your brand colors
- [ ] Updated `index.html` to reference new files
- [ ] Added stone textures to `assets/textures/`
- [ ] Tested on desktop, tablet, mobile
- [ ] Updated back button link to your main site
- [ ] Verified localStorage working (designs save/load)
- [ ] Checked export functionality (PNG + JSON)
- [ ] Tested with screen reader
- [ ] Validated keyboard navigation
- [ ] Optimized texture file sizes
- [ ] Updated meta tags with your company name
- [ ] Verified 60fps performance
- [ ] Added analytics tracking (optional)

---

## Color Selection Tips

**Pick complementary colors**:

```
Primary (Text):       #ffffff (white)
Background:           #0a0a0a (dark)
Secondary (Accent):   [your brand color] - like gold, teal, rust
Tertiary (CTA):       [contrasting color] - like rose, navy
Border:               #333333 (neutral)
```

**Example palettes**:
- **Luxury**: Gold (#d4af37) + Rose (#c17a69) + Dark (#0a0a0a)
- **Modern**: Teal (#20b2aa) + Navy (#001f3f) + Light gray (#f0f0f0)
- **Natural**: Copper (#b87333) + Sage (#9dc183) + Charcoal (#36454f)

---

## Font Selection

Good serif fonts for luxury/stone brands:
- Noto Serif (free, Google Fonts)
- Playfair Display (elegant, Google Fonts)
- Lora (readable, Google Fonts)
- Georgia (classic, web-safe)

Update in CSS:
```css
--brand-font: 'Your Font', 'Fallback Font', serif;
```

---

## Advanced Customization

### Adding Material Pricing

Update config:
```javascript
{
  id: 'stone-1',
  name: 'Premium Stone',
  price: 125,  // ← Add price
  pricePerSqFt: true  // ← Optional unit
}
```

Then in UI, display price when material selected.

### Integrating with CRM

After design save, send to your CRM:
```javascript
studio.on('design:saved', (design) => {
  // Send to your API
  fetch('/api/designs/save', {
    method: 'POST',
    body: JSON.stringify(design)
  });
});
```

### Email Quote Generation

```javascript
exportDesign() {
  const design = this.studio.getDesignState();
  const quote = this.generateQuote(design);
  
  // Email to sales@yourcompany.com
  fetch('/api/email/quote', {
    method: 'POST',
    body: JSON.stringify({ design, email: 'user@example.com' })
  });
}
```

### Analytics

Track user interactions:
```javascript
studio.on('placement:changed', (data) => {
  gtag('event', 'material_placed', {
    material: data.materialId,
    surface: data.surface
  });
});
```

---

## Troubleshooting

**Q: Textures not showing**
- A: Check file paths in config match actual files
- Verify image format (JPG/PNG, not WebP for older browsers)
- Check file sizes (compress with TinyJPG if >500KB)

**Q: Colors look wrong**
- A: Verify CSS variables in `:root`
- Check CSS loads AFTER reset/framework styles
- Clear browser cache (Ctrl+Shift+Del)

**Q: UI cuts off on mobile**
- A: Responsive CSS is built-in, but test at 375px width
- Adjust padding in media queries if needed

**Q: localStorage full error**
- A: Limit saved designs to 5-10 max
- Add cleanup: `localStorage.clear()` after export

**Q: Poor performance**
- A: Reduce texture resolution (2K instead of 4K)
- Enable Night mode (less lighting computation)
- Check for console errors slowing down rendering

---

## Deployment

### Local Testing
```bash
python3 -m http.server 8000
# Visit http://localhost:8000/design-studio/
```

### Production (Simple HTTP Server)
```bash
# Just copy files to your web server
cp -r design-studio /var/www/your-site/
# Access at: https://yoursite.com/design-studio/
```

### Production (With CDN)
```bash
# Serve textures from CDN for faster loading
textureUrl: 'https://cdn.yoursite.com/textures/your-stone.jpg'
```

### Monitoring
- Log errors: `window.studioApp.studio`
- Track exports: Check server logs
- Monitor performance: Use Lighthouse

---

## Support

**Framework breaks?**
- Check browser console for errors
- Verify Three.js loads: `console.log(THREE)`
- Test with latest Chrome first

**Need to add features?**
- Modify `studio-core.js` sparingly (breaks reusability)
- Extend `UIController` in your `index.html` instead
- Add custom event listeners to `studio.eventBus`

**Questions about framework?**
- Review architecture in `README.md`
- Check API reference in `README.md`
- Read code comments in each file

---

## Next Steps

1. ✅ Follow this guide to create your brand files
2. ✅ Test locally with your textures
3. ✅ Deploy to staging environment
4. ✅ Gather user feedback
5. ✅ Iterate on UX/design
6. ✅ Launch to production
7. ✅ Monitor analytics & user behavior
8. ✅ Plan Phase 2 features (pricing, email, analytics)

---

**You're ready to launch!** 🚀

The framework does the heavy lifting. You just customize the brand layer. Questions? Check the README.md or review the code – it's well-documented.
