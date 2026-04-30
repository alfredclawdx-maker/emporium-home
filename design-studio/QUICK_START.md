# Quick Start: Get the Studio Running in 5 Minutes

## For EMPORIUM (Already Set Up)

### 1. Add Textures
```bash
# Place .jpg files in assets/textures/
assets/textures/
├── purple-amethyst.jpg
├── rose-gold.jpg
├── ocean-blue.jpg
├── forest-green.jpg
├── midnight-black.jpg
└── champagne-gold.jpg
```

### 2. Serve Locally
```bash
python3 -m http.server 8000
# Open http://localhost:8000/design-studio/
```

### 3. Done! 🎉
- Select rooms from left panel
- Choose granite from library
- Apply to surfaces
- Save/export your design

---

## For Other Companies (Copy-Paste Instructions)

### Step 1: Copy Framework
```bash
cp -r design-studio /your/site/design-studio
cd /your/site/design-studio
```

### Step 2: Create Config
**File**: `js/your-company-config.js`

```javascript
const YOUR_COMPANY_CONFIG = {
  brand: 'Your Company',
  materials: [
    {
      id: 'stone-1',
      name: 'Stone Name',
      color: '#hexcode',
      textureUrl: '/design-studio/assets/textures/stone-1.jpg',
      price: 85
    }
  ],
  rooms: [
    {
      id: 'kitchen',
      name: 'Kitchen',
      surfaces: ['countertops', 'backsplash', 'flooring']
    }
  ],
  theme: {
    primaryColor: '#ffffff',
    secondaryColor: '#youraccent',
    backgroundColor: '#0a0a0a',
    accentColor: '#yourcolor'
  }
};
```

### Step 3: Update HTML
Edit `index.html`:

```html
<!-- Change line 58 -->
<script src="js/your-company-config.js"></script>

<!-- Change line ~220 in the script section -->
this.studio = new StudioCore(YOUR_COMPANY_CONFIG);
```

### Step 4: Add Theme CSS
**File**: `styles/your-company-theme.css`

```css
:root {
  --brand-primary: #ffffff;
  --brand-accent: #yourcolor;
  --brand-dark: #0a0a0a;
  --brand-text: #ffffff;
  --brand-font: 'Your Font', serif;
}

/* Copy style overrides from emporium-theme.css and customize */
```

Link in HTML line 20:
```html
<link rel="stylesheet" href="styles/your-company-theme.css">
```

### Step 5: Add Textures
```bash
# Place images in assets/textures/
# JPG format, 2048x2048px minimum
# File names must match your config IDs
assets/textures/
├── stone-1.jpg
├── stone-2.jpg
└── stone-3.jpg
```

### Step 6: Update Back Link
Line ~130 in `index.html`:
```html
<a href="https://yoursite.com" id="back-link" class="emporium-back-button">
  ← Back to Your Site
</a>
```

### Step 7: Test
```bash
python3 -m http.server 8000
# Open http://localhost:8000/design-studio/
```

### Step 8: Deploy
```bash
# Copy to your web server
cp -r design-studio /var/www/yoursite/
# Done!
```

---

## Minimal Example (Just the Essentials)

If you want the absolute minimum:

```javascript
// js/minimal-config.js
const CONFIG = {
  brand: 'MyStone',
  materials: [
    {id: '1', name: 'Stone A', color: '#aaa', 
     textureUrl: '/design-studio/assets/textures/1.jpg', price: 50}
  ],
  rooms: [
    {id: 'kitchen', name: 'Kitchen', surfaces: ['countertops']}
  ],
  theme: {
    primaryColor: '#fff',
    secondaryColor: '#333',
    backgroundColor: '#0a0a0a',
    accentColor: '#666'
  }
};
```

That's literally it. The framework handles everything else!

---

## Debugging Tips

### Nothing Shows?
```javascript
// In browser console
console.log(window.studioApp.studio);  // Check if core loaded
console.log(window.studioApp.three.scene);  // Check if 3D loaded
console.log(THREE);  // Check if Three.js loaded
```

### Textures Not Loading?
```javascript
// Check paths
console.log(window.studioApp.studio.getMaterialLibrary());
// Verify each textureUrl is correct
```

### Colors Wrong?
```javascript
// Check CSS loaded
document.styleSheets;
// Check color values in computed styles
getComputedStyle(document.documentElement).getPropertyValue('--brand-accent')
```

### Black Screen?
- Check browser console for errors
- Verify Three.js loaded: `console.log(THREE)`
- Check WebGL support: Try different browser

---

## Performance Checklist

- ✅ Textures optimized to <500KB each
- ✅ Use JPG not PNG (smaller)
- ✅ Compress with TinyJPG.com
- ✅ Test on mobile (should hit 60fps)
- ✅ Check in Night mode (lighter rendering)

---

## File Structure at a Glance

```
design-studio/
├── index.html ...................... Entry point
├── js/
│   ├── studio-core.js ............... Core framework (DON'T TOUCH)
│   ├── three-utils.js .............. 3D helpers (DON'T TOUCH)
│   ├── ui-controller.js ............ UI logic (DON'T TOUCH)
│   └── emporium-config.js .......... Brand config (CUSTOMIZE)
├── styles/
│   ├── studio.css .................. Core styles (DON'T TOUCH)
│   └── emporium-theme.css .......... Brand theme (CUSTOMIZE)
├── assets/textures/ ................ Your images (ADD FILES)
└── README.md ....................... Full documentation
```

**To customize**: Only touch the files marked CUSTOMIZE!

---

## Common Questions

**Q: How do I add more granite colors?**
- Add to `materials: []` in config
- Add texture JPG to `assets/textures/`
- Reload page

**Q: How do I change the background color?**
- Edit `theme.backgroundColor` in config
- Or override in CSS: `--brand-dark: #newcolor;`

**Q: Can I add more rooms?**
- Add to `rooms: []` in config
- Add room builder in `js/three-utils.js`
- Add case in `createRoomModel()` in `index.html`

**Q: How do I integrate with my CRM?**
- Listen to `design:saved` event
- POST to your API
- See README.md for details

**Q: Can this work on mobile?**
- Yes! Fully responsive
- Touch-friendly buttons
- Works on iOS and Android

---

## Need Help?

1. **Read the docs**
   - README.md - Full overview
   - IMPLEMENTATION_GUIDE.md - Detailed customization
   - Code comments - In each .js file

2. **Debug in console**
   - `window.studioApp` - Access the app
   - Check Network tab - Are images loading?
   - Check Console tab - Any errors?

3. **Test different browsers**
   - Chrome (best)
   - Firefox
   - Safari
   - Mobile Chrome/Safari

---

## Deployment Checklist

- [ ] Textures added and paths correct
- [ ] Config file created with your products
- [ ] HTML updated to use your config
- [ ] Brand colors applied
- [ ] Back link points to your site
- [ ] localStorage works (test save/load)
- [ ] Export works (PNG + JSON)
- [ ] Mobile responsive (test at 375px)
- [ ] Performance good (60fps)
- [ ] No console errors
- [ ] Accessibility tested (Tab navigation)

---

You're ready to launch! 🚀

Questions? Check README.md or look at the code – it's documented!
