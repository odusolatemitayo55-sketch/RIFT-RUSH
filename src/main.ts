import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  DirectionalLight,
  MeshBuilder,
  StandardMaterial,
  Color3,
  Color4
} from "@babylonjs/core";

const canvas = document.createElement("canvas");
canvas.id = "gameCanvas";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.position = "fixed";
canvas.style.inset = "0";
canvas.style.touchAction = "none";
document.body.style.margin = "0";
document.body.appendChild(canvas);

const engine = new Engine(canvas, true);
const scene = new Scene(engine);

scene.clearColor = new Color4(0.015, 0.02, 0.07, 1);

const camera = new ArcRotateCamera(
  "camera",
  -Math.PI / 2,
  Math.PI / 3,
  18,
  new Vector3(0, 1, 0),
  scene
);

camera.attachControl(canvas, true);
camera.lowerRadiusLimit = 7;
camera.upperRadiusLimit = 35;

new HemisphericLight(
  "ambient",
  new Vector3(0, 1, 0),
  scene
);

const sun = new DirectionalLight(
  "sun",
  new Vector3(-1, -2, -1),
  scene
);
sun.intensity = 1.2;

// Ground
const ground = MeshBuilder.CreateGround(
  "ground",
  { width: 100, height: 100 },
  scene
);

const groundMat = new StandardMaterial("groundMat", scene);
groundMat.diffuseColor = new Color3(0.08, 0.12, 0.18);
ground.material = groundMat;

// Player
const player = MeshBuilder.CreateCapsule(
  "player",
  { height: 2, radius: 0.45 },
  scene
);

player.position.y = 1;

const playerMat = new StandardMaterial("playerMat", scene);
playerMat.diffuseColor = new Color3(0.1, 0.65, 1);
player.material = playerMat;

// Energy portal
const portal = MeshBuilder.CreateTorus(
  "portal",
  { diameter: 5, thickness: 0.3 },
  scene
);

portal.position = new Vector3(0, 3, 12);

const portalMat = new StandardMaterial("portalMat", scene);
portalMat.emissiveColor = new Color3(0.2, 0.1, 1);
portal.material = portalMat;

// Lighting
camera.setTarget(new Vector3(0, 1, 0));

engine.runRenderLoop(() => {
  portal.rotation.y += 0.01;
  scene.render();
});

window.addEventListener("resize", () => {
  engine.resize();
});

console.log("RIFT RUSH 3D ENGINE INITIALIZED!");