import {
  Scene,
  WebGLRenderer,
  PerspectiveCamera,
  MeshBasicMaterial,
  BoxGeometry,
  Mesh,
} from "three";
import * as CONSTANTS from "../constants";

export default class WebScene {
  private static _instance = new WebScene();
  public static get instance() {
    return this._instance;
  }

  private width: number;
  private height: number;
  private renderer: WebGLRenderer;
  private camera: PerspectiveCamera;

  private readonly _scene = new Scene();

  private constructor() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(this.width, this.height);

    const checkElem = document.querySelector<HTMLDivElement>("#root");
    if (!checkElem) {
      throw "cannot find document root!";
    }

    checkElem.appendChild(this.renderer.domElement);

    const aspectRatio = this.width / this.height;
    this.camera = new PerspectiveCamera(
      CONSTANTS.DEFAULT_FOV,
      aspectRatio,
      CONSTANTS.NEAR_CLIPPING_PLANE_DISTANCE,
      CONSTANTS.VIEW_DISTANCE
    );

    const { x, y, z } = CONSTANTS.INITIAL_POSITION;
    this.camera.position.set(x, y, z);

    window.addEventListener("resize", this.resizeDisplay);
  }

  private resizeDisplay = () => {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setSize(this.width, this.height);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
  };

  public load = () => {
    const testGeometry = new BoxGeometry(1, 1, 1);
    const testMaterial = new MeshBasicMaterial({ color: 0x00ff00 });
    const testCube = new Mesh(testGeometry, testMaterial);

    this._scene.add(testCube);
  };

  public render = () => {
    requestAnimationFrame(this.render);
    this.renderer.render(this._scene, this.camera);
  };
}
