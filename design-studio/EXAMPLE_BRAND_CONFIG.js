/**
 * Example: Granite Co. Design Studio Configuration
 * ==================================================
 * This shows how the framework adapts to a different brand
 * with completely different products, colors, and messaging.
 * 
 * Copy this file and customize it for your company!
 */

const GRANITE_CO_CONFIG = {
  // Brand Identity
  brand: 'Granite Co.',
  storageKey: 'granite-co-designs',

  // Materials - 8 Stone Options (different from EMPORIUM)
  materials: [
    {
      id: 'classic-white',
      name: 'Classic White',
      description: 'Timeless white granite with gray veining',
      color: '#f0f0f0',
      textureUrl: '/design-studio/assets/textures/classic-white.jpg',
      category: 'classic',
      price: 65
    },
    {
      id: 'ebony-black',
      name: 'Ebony Black',
      description: 'Deep black granite with subtle sparkles',
      color: '#1a1a1a',
      textureUrl: '/design-studio/assets/textures/ebony-black.jpg',
      category: 'classic',
      price: 70
    },
    {
      id: 'golden-honey',
      name: 'Golden Honey',
      description: 'Warm honey tones with brown veins',
      color: '#daa520',
      textureUrl: '/design-studio/assets/textures/golden-honey.jpg',
      category: 'premium',
      price: 85
    },
    {
      id: 'emerald-dream',
      name: 'Emerald Dream',
      description: 'Rich emerald green with gold flecks',
      color: '#2d5a3d',
      textureUrl: '/design-studio/assets/textures/emerald-dream.jpg',
      category: 'premium',
      price: 95
    },
    {
      id: 'baltic-blue',
      name: 'Baltic Blue',
      description: 'Cool blue-grey with white patterns',
      color: '#4a6fa5',
      textureUrl: '/design-studio/assets/textures/baltic-blue.jpg',
      category: 'premium',
      price: 90
    },
    {
      id: 'sun-stone',
      name: 'Sun Stone',
      description: 'Orange and red tones, warm and inviting',
      color: '#cd7f32',
      textureUrl: '/design-studio/assets/textures/sun-stone.jpg',
      category: 'premium',
      price: 88
    }
  ],

  // Rooms - 4 Different Layouts
  rooms: [
    {
      id: 'kitchen',
      name: 'Kitchen',
      description: 'Modern kitchen with countertops and backsplash',
      surfaces: ['countertops', 'backsplash', 'flooring']
    },
    {
      id: 'bathroom',
      name: 'Master Bath',
      description: 'Luxury bathroom with vanity',
      surfaces: ['countertops', 'backsplash']
    },
    {
      id: 'dining',
      name: 'Dining Area',
      description: 'Elegant dining space',
      surfaces: ['flooring', 'accentWall']
    },
    {
      id: 'entryway',
      name: 'Entryway',
      description: 'Grand entrance foyer',
      surfaces: ['flooring', 'accentWall']
    }
  ],

  // UI Configuration (same selectors as EMPORIUM)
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

  // Three.js Scene Configuration
  scene: {
    backgroundColor: 0x0a0a0a,
    cameraFOV: 75,
    shadowMapSize: 2048,
    enableFog: true
  },

  // Texture Configuration
  textures: {
    textureBasePath: '/design-studio/assets/textures/',
    repeatScale: 2,
    normalScale: 1
  },

  // Feature Flags - All enabled
  features: {
    enableLightingModes: true,
    enableMeasurements: false,
    enablePropertyEditor: true,
    enableDesignSaving: true,
    enableDesignExport: true,
    enableSocialShare: false,
    enableMobileControls: true
  },

  // Localization - Granite Co. Messaging
  i18n: {
    language: 'en',
    messages: {
      welcome: 'Welcome to Granite Co. Design Studio',
      selectRoom: 'Choose your space',
      selectMaterial: 'Browse our granite collection',
      placeMaterial: 'Apply to your surface',
      designSaved: 'Your design is saved!',
      designLoaded: 'Design loaded successfully',
      exportSuccess: 'Design ready to download',
      noDesigns: 'Start by creating a new design'
    }
  },

  // Performance
  performance: {
    targetFPS: 60,
    enableOptimizations: true,
    maxTextureResolution: 2048
  },

  // Brand Theme - Different from EMPORIUM!
  theme: {
    primaryColor: '#ffffff',      // White text
    secondaryColor: '#2c5f8d',    // Granite Co. blue (instead of gold)
    backgroundColor: '#0a0a0a',   // Dark background
    accentColor: '#8b7355',       // Warm brown (instead of rose)
    textColor: '#ffffff',         // White text
    fontFamily: '"Georgia", serif' // Different font
  }
};

/**
 * DEMONSTRATION: How Different This Config Is
 * 
 * EMPORIUM Config:
 * - Materials: Purple Amethyst, Rose Gold, Ocean Blue, Forest Green, Midnight Black, Champagne Gold
 * - Theme: Gold (#d4af37) accent, Rose (#c17a69) CTA
 * - Message: Luxury brand positioning
 * 
 * Granite Co. Config:
 * - Materials: Classic White, Ebony Black, Golden Honey, Emerald Dream, Baltic Blue, Sun Stone
 * - Theme: Blue (#2c5f8d) accent, Brown (#8b7355) CTA
 * - Message: Classic/traditional positioning
 * 
 * Same framework, completely different brand experience!
 * 
 * KEY TAKEAWAY:
 * Only 3 files need to change to adapt the framework:
 * 1. This config file (your-brand-config.js)
 * 2. Your brand theme stylesheet (your-brand-theme.css)
 * 3. index.html (2 lines to reference your files)
 * 
 * Everything else stays the same!
 */

// Export for use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GRANITE_CO_CONFIG };
}
