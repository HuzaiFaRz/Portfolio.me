import * as THREE from "three";

import lightFragment from "../glsl/lightFragment.glsl";
import lightVertex from "../glsl/lightVertex.glsl";

import {
  EffectComposer,
  RenderPass,
  UnrealBloomPass,
} from "three/examples/jsm/Addons.js";

const heroLightContainer = document.getElementById("Hero_Light_Container");
const heroLightCanvas = document.getElementById("Hero_Light");

let height = heroLightContainer.clientHeight;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  heroLightContainer.clientWidth / heroLightContainer.clientHeight,
  0.1,
  100,
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
  canvas: heroLightCanvas,
  alpha: true,
  antialias: true,
});

renderer.setClearColor(0x000000, 0);
scene.background = null;

renderer.setSize(heroLightContainer.clientWidth, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Post Processing
const composer = new EffectComposer(renderer);

composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(heroLightContainer.clientWidth, height),
  0.9, // Strength
  1.5, // Radius
  0.199, // Threshold
);
composer.addPass(bloomPass);
const boxGeometry = new THREE.BoxGeometry(5, 2, 0.5);
const boxMaterial = new THREE.ShaderMaterial({
  vertexShader: lightVertex,
  fragmentShader: lightFragment,

  uniforms: {
    uGlowColor: { value: new THREE.Color("#FFB29D") },
    uIntensity: { value: 0.7 },
  },

  transparent: true,
  depthWrite: false,
  toneMapped: false,
});

const box = new THREE.Mesh(boxGeometry, boxMaterial);

box.rotation.set(1.1, 0, 0);
box.position.set(0, 1.5, 0);

scene.add(box);

const geometry = new THREE.PlaneGeometry(0.2, 3);

const material = new THREE.MeshBasicMaterial({
  color: "#FFB29D",
});

const line = new THREE.Mesh(geometry, material);

line.position.set(0, 3, 0);

scene.add(line);

window.addEventListener("resize", () => {
  const width = heroLightContainer.clientWidth;
  const height = heroLightContainer.clientHeight;
  renderer.setSize(width, height);
  composer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
});

const hero = document.getElementById("Hero");

const mousePosition = {
  x: 0,
  y: 0,
};

hero.addEventListener("mousemove", (event) => {
  mousePosition.x = event.clientX / hero.clientWidth - 0.5;
  mousePosition.y = event.clientY / hero.clientHeight - 0.5;
  box.rotation.y = mousePosition.x * 0.8;
  box.rotation.x = mousePosition.y + 1.1;
});

function animate() {
  requestAnimationFrame(animate);

  composer.render();
}

animate();
