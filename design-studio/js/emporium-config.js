/**
 * EMPORIUM Granite Design Studio Configuration
 * =============================================
 * Brand-specific configuration and product definitions for EMPORIUM.
 * This file customizes the reusable framework for the EMPORIUM brand.
 */

const EMPORIUM_CONFIG = {
  // Brand Identity
  brand: 'EMPORIUM',
  storageKey: 'emporium-granite-studio',

  // Materials - Premium Granite Collection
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
    {
      id: 'rose-gold',
      name: 'Rose Gold',
      description: 'Warm rose tones with champagne accents',
      color: '#c17a69',
      textureUrl: '/assets/textures/rose-gold.jpg',
      category: 'premium',
      price: 95
    },
    {
      id: 'ocean-blue',
      name: 'Ocean Blue',
      description: 'Deep blue-grey with aquatic patterns',
      color: '#3a5a7a',
      textureUrl: '/assets/textures/ocean-blue.jpg',
      category: 'premium',
      price: 90
    },
    {
      id: 'forest-green',
      name: 'Forest Green',
      description: 'Rich emerald with black speckles',
      color: '#2a4d3c',
      textureUrl: '/assets/textures/forest-green.jpg',
      category: 'premium',
      price: 88
    },
    {
      id: 'midnight-black',
      name: 'Midnight Black',
      description: 'Classic jet black with subtle texture',
      color: '#1a1a1a',
      textureUrl: '/assets/textures/midnight-black.jpg',
      category: 'classic',
      price: 75
    },
    {
      id: 'champagne-gold',
      name: 'Champagne Gold',
      description: 'Elegant gold with cream swirls',
      color: '#d4a574',
      textureUrl: '/assets/textures/champagne-gold.jpg',
      category: 'premium',
      price: 92
    }
  ],

  // Rooms
  rooms: [
    {
      id: 'kitchen',
      name: 'Kitchen',
      description: 'Classic kitchen with countertops and backsplash',
      surfaces: ['countertops', 'backsplash', 'flooring']
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      description: 'Elegant bathroom with vanity and mirror',
      surfaces: ['countertops', 'backsplash']
    },
    {
      id: 'dining',
      name: 'Dining Room',
      description: 'Fine dining space with decorative surfaces',
      surfaces: ['flooring', 'accentWall']
    },
    {
      id: 'laundry',
      name: 'Laundry Room',
      description: 'Functional laundry space with counter',
      surfaces: ['countertops', 'flooring']
    }
  ],

  // UI Configuration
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
    textureBasePath: '/assets/textures/',
    repeatScale: 2,
    normalScale: 1
  },

  // Features
  features: {
    enableLightingModes: true,
    enableMeasurements: false,
    enablePropertyEditor: true,
    enableDesignSaving: true,
    enableDesignExport: true,
    enableSocialShare: false,
    enableMobileControls: true
  },

  // Localization
  i18n: {
    language: 'en',
    messages: {
      welcome: 'Welcome to EMPORIUM Granite Design Studio',
      selectRoom: 'Select a room',
      selectMaterial: 'Choose a granite material',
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

  // Brand Theme
  theme: {
    primaryColor: '#ffffff',
    secondaryColor: '#d4af37', // Gold accent
    backgroundColor: '#0a0a0a',
    accentColor: '#c17a69',
    textColor: '#ffffff',
    fontFamily: '"Noto Serif", serif'
  }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EMPORIUM_CONFIG };
}
