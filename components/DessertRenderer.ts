import { Dessert } from "interfaces";
import { MutableRefObject } from "react";
import {
  Cache,
  Group,
  HemisphereLight,
  MathUtils,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  WebGLRenderTarget,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface DessertRendererOptions {
  doInitialSpin?: boolean;
}

export class DessertRenderer {
  private dessert: Dessert;
  private elementRef: MutableRefObject<HTMLElement>;

  private renderer: WebGLRenderer;
  private scene: Scene;
  private camera: PerspectiveCamera;
  private controls: OrbitControls;
  private model: Group;

  private autoRotateSpeed = 1.5;

  public initialized: boolean = false;
  private paused: boolean = false;
  private contextLost: boolean = false;
  private environmentTarget: WebGLRenderTarget | null = null;
  private doInitialSpin: boolean = true;

  constructor(
    dessert: Dessert,
    elementRef: MutableRefObject<HTMLElement>,
    options: DessertRendererOptions = {}
  ) {
    this.dessert = dessert;
    this.elementRef = elementRef;
    this.doInitialSpin = options.doInitialSpin;
  }

  render() {
    if (this.initialized) {
      // Already initialized. Skip initializing again.
      // This could happen after hot reload during development.
      return;
    }

    this.initializeRenderer();

    this.initializeCamera();
    this.initializeControls();
    this.initializeScene();
    this.loadModel();
    this.mountRenderer();

    this.initialized = true;
    this.paused = false;
    this.animate();
    this.updateCanvasSize({ force: true });
  }

  destroy() {
    this.pause();
    // Tear down controls and remove the canvas so no listeners outlive this
    // instance: a stale handler firing against the removed element would
    // release pointer capture the element no longer holds.
    const canvas = this.renderer?.domElement;
    canvas?.removeEventListener("webglcontextlost", this.handleContextLost);
    canvas?.removeEventListener(
      "webglcontextrestored",
      this.handleContextRestored
    );
    this.controls?.dispose();
    this.renderer?.domElement.remove();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.environmentTarget?.dispose();
    this.environmentTarget = null;
    this.renderer = null;
  }

  private initializeRenderer() {
    Cache.enabled = true;
    this.renderer = new WebGLRenderer({
      antialias: true,
      alpha: true,

      // https://attackingpixels.com/tips-tricks-optimizing-three-js-performance/
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = SRGBColorSpace;

    // Track context loss ourselves so the render loop stops against a dead
    // context and can rebuild what doesn't survive a restore.
    const canvas = this.renderer.domElement;
    canvas.addEventListener("webglcontextlost", this.handleContextLost);
    canvas.addEventListener(
      "webglcontextrestored",
      this.handleContextRestored
    );
  }

  // three.js's internal listener already calls preventDefault() on context
  // loss, which is what lets the browser fire webglcontextrestored. We just
  // stop rendering into the dead context until then.
  private handleContextLost = () => {
    this.contextLost = true;
  };

  private handleContextRestored = () => {
    if (!this.renderer) {
      // Destroyed while the context was lost; nothing to restore into.
      return;
    }
    // Geometry and textures are re-uploaded automatically by three.js on the
    // next render, but render-target content (the environment map below)
    // does not survive context loss and must be regenerated.
    this.generateEnvironment();
    this.contextLost = false;
    if (!this.paused) {
      // The render loop stopped when the context was lost; restart it
      // without touching `paused`, which may reflect a deliberate pause.
      this.animate();
    }
  };

  private initializeScene() {
    this.scene = new Scene();
    this.scene.background = null;

    // Safety net: all other illumination comes from the environment map, so
    // if it ever fails to generate the materials would render pure black.
    // This dim hemisphere light keeps the model visible instead.
    this.scene.add(new HemisphereLight(0xffffff, 0x777777, 0.5));

    this.generateEnvironment();
  }

  private generateEnvironment() {
    const room = new RoomEnvironment();
    const pmremGenerator = new PMREMGenerator(this.renderer);
    this.environmentTarget?.dispose();
    this.environmentTarget = pmremGenerator.fromScene(room, 0.04);
    this.scene.environment = this.environmentTarget.texture;
    // dispose() frees the generator's internal materials and temporary
    // targets only; the generated environment texture belongs to us.
    pmremGenerator.dispose();
    room.dispose();
  }

  private initializeCamera() {
    this.camera = new PerspectiveCamera(50, 1, 1, 100);
    this.camera.position.set(10, 5, 8);
  }

  private initializeControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    // Firefox throws NotFoundError when pointer capture is released for a
    // pointer the element no longer holds (OrbitControls calls
    // releasePointerCapture unguarded after pointercancel or context loss);
    // Chrome ignores it silently. Guarding keeps that stale-capture state
    // from surfacing as an uncaught runtime error.
    const canvas = this.renderer.domElement;
    const releasePointerCapture = canvas.releasePointerCapture.bind(canvas);
    canvas.releasePointerCapture = (pointerId: number) => {
      if (canvas.hasPointerCapture(pointerId)) releasePointerCapture(pointerId);
    };
    this.controls.target.set(0, this.dessert.model.cameraYPosition || 0.25, 0);
    this.controls.update();
    this.controls.enableRotate = true;
    this.controls.enablePan = false;
    this.controls.enableDamping = true;
    this.controls.enableZoom = false;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = this.doInitialSpin
      ? 160
      : this.autoRotateSpeed;
    this.controls.minPolarAngle = 1;
    this.controls.maxPolarAngle =
      this.dessert.model.allowedUserRotation === "horizontal-only"
        ? this.controls.minPolarAngle
        : 2;
  }

  static loader: GLTFLoader;
  private async loadModel() {
    if (!DessertRenderer.loader) {
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderConfig({ type: "js" });
      dracoLoader.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
      DessertRenderer.loader = new GLTFLoader();
      DessertRenderer.loader.setDRACOLoader(dracoLoader);
    }

    try {
      this.model = (
        await DessertRenderer.loader.loadAsync(this.dessert.model.path)
      ).scene;

      this.model.scale.set(
        this.dessert.model.scale,
        this.dessert.model.scale,
        this.dessert.model.scale
      );
      this.model.rotateX(this.dessert.model.rotation.x);
      this.model.rotateY(this.dessert.model.rotation.y);
      this.model.rotateZ(this.dessert.model.rotation.z);
      this.scene.add(this.model);
    } catch (e) {
      console.error("Unable to load model:", e);
    }

    if (this.doInitialSpin) {
      // We were already spinning faster at start. Now slow down.
      setTimeout(() => {
        this.controls.autoRotateSpeed = this.autoRotateSpeed;
      }, 150);
    }
  }

  private animate() {
    if (!this.initialized) {
      // Not ready yet to animate. When initialized it will start automatically.
      // We could end up here if we called resume() before initialization.
      return;
    }

    if (this.paused || this.contextLost) {
      // A lost context stops the loop until webglcontextrestored fires;
      // a deliberate pause waits for resume().
      return;
    }

    this.controls?.update();
    this.renderer?.render(this.scene, this.camera);

    // Continue animation loop
    requestAnimationFrame(this.animate.bind(this));
  }

  private mountRenderer() {
    if (this.elementRef.current.childNodes.length) {
      // Something is already mounted. Maybe we're hot reloading right now?
      // Remove existing nodes.

      while (this.elementRef.current.firstChild) {
        this.elementRef.current.removeChild(this.elementRef.current.lastChild);
      }
    }

    this.elementRef.current.appendChild(this.renderer.domElement);
  }

  updateCanvasSize({ force = false }: { force: boolean }) {
    const fov = 20;
    const planeAspectRatio = 16 / 9;

    if (this.camera.aspect > planeAspectRatio) {
      // window too large
      this.camera.fov = fov;
    } else {
      // window too narrow
      const cameraHeight = Math.tan(MathUtils.degToRad(fov / 2));
      const ratio = this.camera.aspect / planeAspectRatio;
      const newCameraHeight = cameraHeight / ratio;
      this.camera.fov = MathUtils.radToDeg(Math.atan(newCameraHeight)) * 2;
    }

    if (!this.elementRef.current) {
      this.pause();
      return;
    }

    const { width, height } = this.elementRef.current.getBoundingClientRect();

    // adjust displayBuffer size to match
    if (
      force ||
      this.renderer.domElement.width !== width ||
      this.renderer.domElement.height !== height
    ) {
      // you must pass false here or three.js sadly fights the browser
      this.renderer.setSize(width, height, false);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
    }
  }

  pause() {
    this.paused = true;
  }

  resume() {
    this.paused = false;
    this.animate();
  }
}
