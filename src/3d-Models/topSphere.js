import * as THREE from "three";

import boxFragment from "../glsl/boxFragment.glsl";
import boxVertex from "../glsl/boxVertex.glsl";
import lineVertex from "../glsl/lineVertex.glsl";
import lineFragment from "../glsl/lineFragment.glsl";
import {
  EffectComposer,
  RenderPass,
  UnrealBloomPass,
} from "three/examples/jsm/Addons.js";

const hero = document.getElementById("Hero");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  hero.clientWidth / hero.clientHeight,
  0.1,
  100,
);

camera.position.z = 20;

const heroCanvas = document.getElementById("Hero_Circle");

const renderer = new THREE.WebGLRenderer({
  canvas: heroCanvas,
  alpha: true,
  antialias: true,
});

const renderTarget = new THREE.WebGLRenderTarget(
  window.innerWidth,
  window.innerHeight,
  { type: THREE.HalfFloatType },
);

renderer.setSize(hero.clientWidth, hero.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const composer = new EffectComposer(renderer);

composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(hero.clientWidth, hero.clientHeight),
  2.1, // Strength
  1.5, // Radius
  0.1, // Threshold
);

composer.addPass(bloomPass);

const boxGeometry = new THREE.BoxGeometry(10, 16, 2);
const boxMaterial = new THREE.MeshBasicMaterial({
  color: 0x830000,
});

const box = new THREE.Mesh(boxGeometry, boxMaterial);
box.rotation.y = 0;
box.rotation.x = 1.6;
box.rotation.z = 1.6;

box.position.set(0, 8, 0);

scene.add(box);
const glowMaterial = new THREE.ShaderMaterial({
  fragmentShader: boxFragment,
  vertexShader: boxVertex,
  uniforms: {
    uGlowColor: { value: new THREE.Color("white") },
    uIntensity: { value: 0.4 },
    uTime: { value: 0 },
  },

  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  depthTest: false,
});
const glow = new THREE.Mesh(new THREE.PlaneGeometry(10, 16), glowMaterial);

glow.position.copy(box.position);
glow.rotation.copy(box.rotation);
scene.add(glow);

const geometry = new THREE.PlaneGeometry(1, 15, 100, 100);
const material = new THREE.ShaderMaterial({
  vertexShader: lineVertex,
  fragmentShader: lineFragment,
  uniforms: {
    uTime: { value: 0 },
  },
  transparent: true,

  side: THREE.DoubleSide,
});

const line = new THREE.Mesh(geometry, material);

line.position.set(0, 13, 0);

scene.add(line);

// heroCanvas.addEventListener("mousemove", (event) => {
//   const vector = new THREE.Vector3();
//   const screenX = (vector.x * 0.5 + 0.5) * heroCanvas.clientWidth;
//   if (screenX - 20 < event.clientX && screenX + 20 > event.clientX) {
//     const x = event.clientX / screenX;
//     material.uniforms.uTime.value += x;
//   }
// });

window.addEventListener("resize", () => {
  renderer.setSize(hero.clientWidth, hero.clientHeight);
  camera.aspect = hero.clientWidth / hero.clientHeight;
  camera.updateProjectionMatrix();
});

function animate() {
  window.requestAnimationFrame(animate);
  // box.rotation.z += 0.001;
  // glow.rotation.z += 0.001;
  composer.render();
}
animate();
