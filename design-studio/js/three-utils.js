/**
 * Three.js Utilities for GraniteStudio
 * ====================================
 * Reusable helpers for scene setup, lighting, materials, and room rendering.
 * Framework-agnostic - returns Three.js objects for use by any implementation.
 */

class ThreeJSSetup {
  constructor(containerElement, config = {}) {
    this.container = containerElement;
    this.config = {
      width: config.width || window.innerWidth,
      height: config.height || window.innerHeight,
      backgroundColor: config.backgroundColor || 0x0a0a0a,
      cameraFOV: config.cameraFOV || 75,
      ...config
    };

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.lights = {};
    this.materials = {};
    this.meshes = {};
    this.animationFrameId = null;
  }

  // ============ Scene Setup ============
  initScene() {
    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.config.backgroundColor);
    this.scene.fog = new THREE.Fog(this.config.backgroundColor, 100, 200);

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      this.config.cameraFOV,
      this.config.width / this.config.height,
      0.1,
      1000
    );
    this.camera.position.set(0, 1.5, 3);
    this.camera.lookAt(0, 0.8, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(this.config.width, this.config.height);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    this.container.appendChild(this.renderer.domElement);

    // Handle window resize
    this.onWindowResize = () => this.handleWindowResize();
    window.addEventListener('resize', this.onWindowResize);

    return { scene: this.scene, camera: this.camera, renderer: this.renderer };
  }

  handleWindowResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  // ============ Lighting ============
  setupLighting() {
    // Ambient light (global illumination)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);
    this.lights.ambient = ambientLight;

    // Main directional light (sun)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 8, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);
    this.lights.directional = directionalLight;

    // Fill light (secondary)
    const fillLight = new THREE.DirectionalLight(0x6688ff, 0.4);
    fillLight.position.set(-5, 4, -5);
    this.scene.add(fillLight);
    this.lights.fill = fillLight;

    return this.lights;
  }

  setLightingMode(mode) {
    if (!this.lights.directional) return;

    if (mode === 'night') {
      this.lights.directional.intensity = 0.3;
      this.lights.ambient.intensity = 0.2;
      this.lights.fill.intensity = 0.2;
      this.lights.directional.color.setHex(0x4488ff);
    } else {
      this.lights.directional.intensity = 0.8;
      this.lights.ambient.intensity = 0.6;
      this.lights.fill.intensity = 0.4;
      this.lights.directional.color.setHex(0xffffff);
    }
  }

  // ============ Textures ============
  loadTexture(url) {
    return new THREE.TextureLoader().load(url);
  }

  createGraniteTexture(textureUrl, options = {}) {
    const texture = this.loadTexture(textureUrl);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(options.repeatX || 2, options.repeatY || 2);
    return texture;
  }

  // ============ Materials ============
  createGraniteMaterial(textureUrl, options = {}) {
    const map = this.createGraniteTexture(textureUrl, options);
    
    const materialConfig = {
      map: map,
      roughness: options.roughness ?? (options.finish === 'honed' ? 0.7 : 0.2),
      metalness: options.metalness ?? 0.1,
      normalScale: new THREE.Vector2(options.normalScale ?? 1, options.normalScale ?? 1),
    };

    const material = new THREE.MeshStandardMaterial(materialConfig);
    
    // Store for reference
    this.materials[options.id || Math.random()] = material;
    
    return material;
  }

  createPlainMaterial(color, options = {}) {
    return new THREE.MeshStandardMaterial({
      color: color,
      roughness: options.roughness ?? 0.5,
      metalness: options.metalness ?? 0.0
    });
  }

  // ============ Room Models ============
  createKitchenRoom(config = {}) {
    const group = new THREE.Group();

    // Floor
    const floorGeom = new THREE.PlaneGeometry(6, 5);
    const floorMat = this.createPlainMaterial(0x333333, { roughness: 0.8 });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    // Walls
    const wallMat = this.createPlainMaterial(0xf5f5f5, { roughness: 0.9 });
    
    // Back wall
    const backWallGeom = new THREE.PlaneGeometry(6, 3.5);
    const backWall = new THREE.Mesh(backWallGeom, wallMat);
    backWall.position.z = -2.5;
    backWall.position.y = 1.75;
    backWall.receiveShadow = true;
    group.add(backWall);

    // Left wall
    const leftWallGeom = new THREE.PlaneGeometry(5, 3.5);
    const leftWall = new THREE.Mesh(leftWallGeom, wallMat);
    leftWall.position.x = -3;
    leftWall.position.y = 1.75;
    leftWall.rotation.y = Math.PI / 2;
    leftWall.receiveShadow = true;
    group.add(leftWall);

    // Ceiling
    const ceilingGeom = new THREE.PlaneGeometry(6, 5);
    const ceilingMat = this.createPlainMaterial(0xfafafa, { roughness: 0.95 });
    const ceiling = new THREE.Mesh(ceilingGeom, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 3.5;
    ceiling.receiveShadow = true;
    group.add(ceiling);

    // Kitchen counter (countertop base)
    const counterGeom = new THREE.BoxGeometry(4, 0.9, 0.6);
    const counterMat = this.createPlainMaterial(0x555555, { roughness: 0.7 });
    const counter = new THREE.Mesh(counterGeom, counterMat);
    counter.position.set(0, 0.45, -0.3);
    counter.castShadow = true;
    counter.receiveShadow = true;
    counter.userData.surface = 'countertops';
    group.add(counter);

    // Backsplash base
    const backsplashGeom = new THREE.BoxGeometry(4, 0.6, 0.05);
    const backsplashMat = this.createPlainMaterial(0x666666, { roughness: 0.6 });
    const backsplash = new THREE.Mesh(backsplashGeom, backsplashMat);
    backsplash.position.set(0, 1.4, -0.575);
    backsplash.castShadow = true;
    backsplash.receiveShadow = true;
    backsplash.userData.surface = 'backsplash';
    group.add(backsplash);

    // Store meshes
    this.meshes.counter = counter;
    this.meshes.backsplash = backsplash;
    this.meshes.floor = floor;

    return group;
  }

  createBathroomRoom(config = {}) {
    const group = new THREE.Group();

    // Floor
    const floorGeom = new THREE.PlaneGeometry(3.5, 4);
    const floorMat = this.createPlainMaterial(0x2a2a2a, { roughness: 0.8 });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    // Walls
    const wallMat = this.createPlainMaterial(0xe8e8e8, { roughness: 0.9 });
    
    // Back wall
    const backWallGeom = new THREE.PlaneGeometry(3.5, 2.8);
    const backWall = new THREE.Mesh(backWallGeom, wallMat);
    backWall.position.z = -2;
    backWall.position.y = 1.4;
    backWall.receiveShadow = true;
    group.add(backWall);

    // Ceiling
    const ceilingGeom = new THREE.PlaneGeometry(3.5, 4);
    const ceilingMat = this.createPlainMaterial(0xfafafa, { roughness: 0.95 });
    const ceiling = new THREE.Mesh(ceilingGeom, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 2.8;
    ceiling.receiveShadow = true;
    group.add(ceiling);

    // Vanity counter
    const vanityGeom = new THREE.BoxGeometry(2, 0.85, 0.55);
    const vanityMat = this.createPlainMaterial(0x444444, { roughness: 0.7 });
    const vanity = new THREE.Mesh(vanityGeom, vanityMat);
    vanity.position.set(0, 0.425, 0);
    vanity.castShadow = true;
    vanity.receiveShadow = true;
    vanity.userData.surface = 'countertops';
    group.add(vanity);

    // Mirror backsplash
    const mirrorGeom = new THREE.BoxGeometry(2, 0.5, 0.05);
    const mirrorMat = this.createPlainMaterial(0xcccccc, { roughness: 0.3 });
    const mirror = new THREE.Mesh(mirrorGeom, mirrorMat);
    mirror.position.set(0, 1.2, -0.275);
    mirror.castShadow = true;
    mirror.receiveShadow = true;
    mirror.userData.surface = 'backsplash';
    group.add(mirror);

    this.meshes.vanity = vanity;
    this.meshes.mirror = mirror;
    this.meshes.floor = floor;

    return group;
  }

  createDiningRoom(config = {}) {
    const group = new THREE.Group();

    // Floor
    const floorGeom = new THREE.PlaneGeometry(5, 5);
    const floorMat = this.createPlainMaterial(0x4a3728, { roughness: 0.7 });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    // Walls
    const wallMat = this.createPlainMaterial(0xf0e6d2, { roughness: 0.85 });
    
    const backWallGeom = new THREE.PlaneGeometry(5, 3);
    const backWall = new THREE.Mesh(backWallGeom, wallMat);
    backWall.position.z = -2.5;
    backWall.position.y = 1.5;
    backWall.receiveShadow = true;
    group.add(backWall);

    // Ceiling
    const ceilingGeom = new THREE.PlaneGeometry(5, 5);
    const ceilingMat = this.createPlainMaterial(0xf8f6f0, { roughness: 0.9 });
    const ceiling = new THREE.Mesh(ceilingGeom, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 3;
    ceiling.receiveShadow = true;
    group.add(ceiling);

    // Dining table surface
    const tableGeom = new THREE.BoxGeometry(3, 0.05, 2);
    const tableMat = this.createPlainMaterial(0x3d2817, { roughness: 0.6 });
    const table = new THREE.Mesh(tableGeom, tableMat);
    table.position.y = 0.75;
    table.castShadow = true;
    table.receiveShadow = true;
    table.userData.surface = 'flooring';
    group.add(table);

    this.meshes.floor = floor;
    this.meshes.table = table;

    return group;
  }

  createLaundryRoom(config = {}) {
    const group = new THREE.Group();

    // Floor
    const floorGeom = new THREE.PlaneGeometry(3, 4);
    const floorMat = this.createPlainMaterial(0x3a3a3a, { roughness: 0.8 });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    group.add(floor);

    // Walls
    const wallMat = this.createPlainMaterial(0xdddddd, { roughness: 0.9 });
    
    const backWallGeom = new THREE.PlaneGeometry(3, 2.8);
    const backWall = new THREE.Mesh(backWallGeom, wallMat);
    backWall.position.z = -2;
    backWall.position.y = 1.4;
    backWall.receiveShadow = true;
    group.add(backWall);

    // Ceiling
    const ceilingGeom = new THREE.PlaneGeometry(3, 4);
    const ceilingMat = this.createPlainMaterial(0xfafafa, { roughness: 0.95 });
    const ceiling = new THREE.Mesh(ceilingGeom, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 2.8;
    ceiling.receiveShadow = true;
    group.add(ceiling);

    // Sink counter
    const sinkGeom = new THREE.BoxGeometry(2.5, 0.8, 0.6);
    const sinkMat = this.createPlainMaterial(0x555555, { roughness: 0.7 });
    const sink = new THREE.Mesh(sinkGeom, sinkMat);
    sink.position.set(0, 0.4, 0);
    sink.castShadow = true;
    sink.receiveShadow = true;
    sink.userData.surface = 'countertops';
    group.add(sink);

    this.meshes.sink = sink;
    this.meshes.floor = floor;

    return group;
  }

  // ============ Animation & Rendering ============
  startRenderLoop(onFrame) {
    const animate = () => {
      this.animationFrameId = requestAnimationFrame(animate);
      
      if (onFrame) onFrame();
      
      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  stopRenderLoop() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  // ============ Cleanup ============
  dispose() {
    this.stopRenderLoop();
    window.removeEventListener('resize', this.onWindowResize);
    
    if (this.renderer) {
      this.renderer.dispose();
      this.container.removeChild(this.renderer.domElement);
    }
  }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ThreeJSSetup };
}
