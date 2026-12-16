import * as THREE from "three";

import gsap from "gsap";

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
  0, // Strength
  0, // Radius
  0, // Threshold
);

composer.addPass(bloomPass);
const boxGeometry = new THREE.BoxGeometry(5, 2, 0.5);
const boxMaterial = new THREE.ShaderMaterial({
  vertexShader: lightVertex,
  fragmentShader: lightFragment,
  uniforms: {
    uGlowColor: { value: new THREE.Color("#FFB29D") },
    uIntensity: { value: 2 },
  },
  transparent: true,
  depthWrite: false,
  toneMapped: false,
});

const box = new THREE.Mesh(boxGeometry, boxMaterial);

box.rotation.set(1.1, 0, 0);
scene.add(box);

const geometry = new THREE.PlaneGeometry(0.2, 3);

const material = new THREE.MeshBasicMaterial({
  color: "#FFB29D",
});

const line = new THREE.Mesh(geometry, material);

gsap.set([box.position, line.position], {
  y: 15,
  duration: 2,
  ease: "power3.out",
});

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

let isLoadingDone = false;

hero.addEventListener("mousemove", (event) => {
  if (!isLoadingDone) return;
  mousePosition.x = event.clientX / hero.clientWidth - 0.5;
  mousePosition.y = event.clientY / hero.clientHeight - 0.5;
  gsap.to(box.rotation, {
    y: mousePosition.x * 0.6,
    x: mousePosition.y + 1.1,
    duration: 0.8,
    ease: "power1.out",
  });
  gsap.to([box.position, line.position], {
    x: mousePosition.x * 5,
    duration: 0.8,
    ease: "power1.out",
  });
});

const navBack = document.getElementById("NavBack");

gsap.to(heroLightCanvas, {
  y: 2,
  duration: 0.9,
  repeat: -1,
  yoyo: true,
  ease: "power1.out",
});

const lightAnimaHandler = () => {
  return new Promise((resolve) => {
    gsap.to(box.position, {
      y: 1.5,
      duration: 2,
      ease: "power3.out",
    });
    gsap.to(line.position, {
      y: 3,
      duration: 2,
      ease: "power3.out",
      onComplete: function () {
        bloomPass.strength = 0.9;
        bloomPass.radius = 1.5;
        bloomPass.threshold = 0.199;
        boxMaterial.uniforms.uIntensity.value = 0.7;
        isLoadingDone = true;
        gsap.to(navBack, {
          backgroundColor: "rgb(255, 128, 106, 0.1)",
          opacity: 0,
          zIndex: 0,
          duration: 0.2,
          onComplete: resolve,
        });
      },
    });
  });
};

function animate() {
  requestAnimationFrame(animate);
  composer.render();
}

animate();
export default lightAnimaHandler;
