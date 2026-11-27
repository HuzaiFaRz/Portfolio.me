import * as THREE from "three";

import gunModel from "/gun.glb";

import { GLTFLoader } from "three/examples/jsm/Addons.js";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);

camera.position.set(0, 0, 0.59);

const lightTR = new THREE.DirectionalLight("white", 5);
const lightBL = new THREE.DirectionalLight("white", 5);

lightTR.position.set(3, 3, 3);
lightBL.position.set(-3, -3, -3);
scene.add(lightTR);
scene.add(lightBL);

const loader = new GLTFLoader();
let modelContainer = new THREE.Group();

// loader.load(gunModel, (gltf) => {
//   const model = gltf.scene;
//   const box = new THREE.Box3().setFromObject(model);
//   const center = box.getCenter(new THREE.Vector3());
//   model.position.x -= center.x;
//   model.position.z -= center.z;
//   model.position.y -= center.y;
//   model.scale.set(0.8, 0.8, 0.8);
//   model.rotation.set((Math.PI + 0.2) * 2, (Math.PI + 0.845) * 2, 0);
//   modelContainer.add(model);
//   modelContainer.position.set(0, -0.1, 0);
//   scene.add(modelContainer);
// });

const mousePosition = {
  x: 0,
  y: 0,
};

// window.addEventListener("mousemove", (event) => {
//   mousePosition.x = -(event.clientX / window.innerWidth - 0.5);
//   mousePosition.y = event.clientY / window.innerHeight - 0.5;
//   modelContainer.rotation.y = mousePosition.x * 1.4;
//   modelContainer.rotation.x = -mousePosition.y * 1.6;
//   modelContainer.rotation.z = -mousePosition.x * 0.11;
// });

const gunCanvas = document.getElementById("Gun_Canvas");
const renderer = new THREE.WebGLRenderer({ canvas: gunCanvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

// function animate() {
//   window.requestAnimationFrame(animate);
//   renderer.render(scene, camera);
// }
// animate();
