import './style.css'
// import javascriptLogo from './javascript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.js'
// setupCounter(document.querySelector('#counter'))

import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { XRControllerModelFactory } from 'three/addons/webxr/XRControllerModelFactory.js';
import { setupTeleport } from './teleport.js'; // Import our new module

// 1. Scene Setup
const scene = new THREE.Scene();
// 1. Sky Background (a simple gradient-like color)
 scene.background = new THREE.Color(0x87CEEB); // Sky Blue

// 2. Hemisphere Light (Simulates sky and ground light)
// Sky color, Ground color, Intensity
const light = new THREE.HemisphereLight(0xffffff, 0x444444, 2);
light.position.set(0, 50, 0);
scene.add(light);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
dirLight.position.set(10, 20, 10);
scene.add(dirLight);

const userGroup = new THREE.Group();
scene.add(userGroup);

// Floor
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: 0x444444 })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// Visual Grid
const grid = new THREE.GridHelper(200, 100, 0x444444, 0x222222);
scene.add(grid);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 3); // Standard VR height
userGroup.add(camera);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.xr.enabled = true; // IMPORTANT: Enables WebXR
document.body.appendChild(renderer.domElement);

// 2. Add the VR Button
document.body.appendChild(VRButton.createButton(renderer));
// Window resize handling
window.addEventListener( 'resize', onWindowResize );

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// 3. Add a simple cube
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
cube.position.set(0, 1.6, -3);
scene.add(cube);

// Setup Controllers
const factory = new XRControllerModelFactory();
const controllers = [0, 1].map(i => {
    const c = renderer.xr.getController(i);
    userGroup.add(c);
    const grip = renderer.xr.getControllerGrip(i);
    grip.add(factory.createControllerModel(grip));
    userGroup.add(grip);
    return c;
});

// Initialize Teleportation module
const teleport = setupTeleport(scene, userGroup, controllers, floor);

// 4. Animation Loop (Use setAnimationLoop for XR)
renderer.setAnimationLoop(() => {
  cube.rotation.y += 0.01;
  teleport.update(); // Run the logic imported from our file
  renderer.render(scene, camera);
});


