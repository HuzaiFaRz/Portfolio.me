import * as THREE from "three";

import boxFragment from "../glsl/boxFragment.glsl";
import boxVertex from "../glsl/boxVertex.glsl";

import {
  EffectComposer,
  RenderPass,
  UnrealBloomPass,
} from "three/examples/jsm/Addons.js";

const hero = document.getElementById("Hero");
const heroCanvas = document.getElementById("Hero_Circle");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  hero.clientWidth / hero.clientHeight,
  0.1,
  100,
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
  canvas: heroCanvas,
  antialias: true,
});

scene.background = new THREE.Color("#0b291e");

renderer.setSize(hero.clientWidth,  hero.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Post Processing
const composer = new EffectComposer(renderer);

composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(hero.clientWidth, hero.clientHeight),
  1.5, // Strength
  0.9, // Radius
  0.199, // Threshold
);
composer.addPass(bloomPass);
const boxGeometry = new THREE.BoxGeometry(5, 2, 0.5);
const boxMaterial = new THREE.ShaderMaterial({
  vertexShader: boxVertex,
  fragmentShader: boxFragment,
  uniforms: {
    uGlowColor: { value: new THREE.Color("#408A71") },
    uIntensity: { value: 1 },
    uTime: { value: 0 },
  },
  toneMapped: false,
  transparent: false,
});

const box = new THREE.Mesh(boxGeometry, boxMaterial);

box.rotation.set(1.2, 0, 0);
box.position.set(0, 1.5, 0);

scene.add(box);

// Line
const geometry = new THREE.PlaneGeometry(0.2, 3);

const material = new THREE.MeshBasicMaterial({
  color: "#408A71",
});

const line = new THREE.Mesh(geometry, material);

line.position.set(0, 3, 0);

scene.add(line);

// Resize
window.addEventListener("resize", () => {
  const width = hero.clientWidth;
  const height = hero.clientHeight;

  renderer.setSize(width, height);
  composer.setSize(width, height);

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
});

// Animation
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  
  composer.render();
}

animate();
