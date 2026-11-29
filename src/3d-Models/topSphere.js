import * as THREE from "three";

import circleFragment from "../glsl/circleFragment.glsl";
import circleVertex from '../glsl/circleVertex.glsl'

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

renderer.setSize(hero.clientWidth, hero.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const torusGeometry = new THREE.TorusGeometry(10, 0.9, 64, 200);
const torusMaterial = new THREE.MeshPhysicalMaterial({
  color: "#FF0000",

  transparent: true,
  opacity: 1,
  roughness: 0.15,
  depthWrite: false,
});

const ring = new THREE.Mesh(torusGeometry, torusMaterial);
ring.rotation.y = -1.9;
ring.position.set(18, 0, 0);

const sphereGeometry = new THREE.SphereGeometry(10, 32, 32);
const sphereMaterial = new THREE.ShaderMaterial({
  fragmentShader: circleFragment,
  vertexShader: circleVertex,
});

const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.rotation.y = -1.9;
sphere.position.set(18, 0, 0);

scene.add(sphere);
scene.add(ring);

const ambientLight = new THREE.AmbientLight("white", 1);
scene.add(ambientLight);
const pointLight = new THREE.PointLight("white", 1, 100);
pointLight.position.set(0, 10, 10);
scene.add(pointLight);

window.addEventListener("resize", () => {
  renderer.setSize(hero.clientWidth, hero.clientHeight);
  camera.aspect = hero.clientWidth / hero.clientHeight;
  camera.updateProjectionMatrix();
});

function animate() {
  window.requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();
