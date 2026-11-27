import * as THREE from "three";
import vertex from "../glsl/vertex.glsl";
import fragment from "../glsl/fragment.glsl";
import { OrbitControls } from "three/examples/jsm/Addons.js";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);

camera.position.z = 5;

scene.add(camera);

const geometry = new THREE.PlaneGeometry(6, 6, 50, 50);

const material = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uTexture: { value: new THREE.TextureLoader().load("/public/banner.jpg") },
  },
  vertexShader: vertex,
  fragmentShader: fragment,
  wireframe: false,
  side: THREE.DoubleSide,
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const Banner_Canvas = document.getElementById("Banner_Canvas");
const renderer = new THREE.WebGLRenderer({
  canvas: Banner_Canvas,
  antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.render(scene, camera);
// const controls = new OrbitControls(camera, renderer.domElement);
// controls.enableDamping = true;


renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const responsive = () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  // cube.geometry.dispose();
  // cube.geometry = new THREE.PlaneGeometry(
  //   (window.innerWidth / window.innerHeight) * 9.5,
  //   4,
  //   100,
  //   100,
  // );
};

window.addEventListener("resize", responsive);
const mousePosition = {
  x: 0,
  y: 0,
};

window.addEventListener("mousemove", (event) => {
  mousePosition.x = event.clientX / window.innerWidth - 0.5;
  mousePosition.y = event.clientY / window.innerHeight - 0.5;
});

const animate = () => {
  window.requestAnimationFrame(animate);
  // cube.rotation.x += 0.01;
  cube.lookAt(mousePosition.x * 2, -mousePosition.y * 2, 1);
  // controls.update();
  material.uniforms.uTime.value += 0.1;
  renderer.render(scene, camera);
};
animate();
