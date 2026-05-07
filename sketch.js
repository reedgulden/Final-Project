let camX = 0;
let camZ = 500;
let rotX = 0;
let rotY = 0;
let imgs = [];

 
function preload() {
  for (let i = 1; i <= 7; i++) {
    imgs.push(loadImage("art" + i + ".jpg"));
  }
}
 
function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  noStroke();
}

 
// movement fucntions
function handleMovement() {
  let speed = 5;
  if (keyIsDown(87)) { camX += sin(rotY) * speed; camZ -= cos(rotY) * speed; }
  if (keyIsDown(83)) { camX -= sin(rotY) * speed; camZ += cos(rotY) * speed; }
  if (keyIsDown(65)) { camX -= cos(rotY) * speed; camZ -= sin(rotY) * speed; }
  if (keyIsDown(68)) { camX += cos(rotY) * speed; camZ += sin(rotY) * speed; }
  if (mouseIsPressed) {
    rotY += movedX * 0.01;
    rotX += movedY * 0.01;
    rotX = constrain(rotX, -PI / 2, PI / 2);
  }
}
 
//camera functions
function setupCamera() {
  let dirX = sin(rotY);
  let dirZ = cos(rotY);
  let dirY = sin(rotX);
  camera(
    camX, 0, camZ,
    camX + dirX * 100,
    dirY * 100,
    camZ - dirZ * 100,
    0, 1, 0
  );
}
 
//lighting
function setupLighting() {
  ambientLight(170);
  directionalLight(220, 220, 210, 0, -1, -0.3);
 
  // lights
  let lightY = -185;
  let backLights = [
    [-200, lightY, -220],
    [   0, lightY, -220],
    [ 200, lightY, -220],
  ];
  for (let lp of backLights) {
    pointLight(255, 245, 220, lp[0], lp[1], lp[2]);
  }
}
 

function draw() {
  background(242);
  handleMovement();
  setupCamera();
  setupLighting();
  drawGallery();
}
 
// gallery basics
function drawGallery() {
  let roomSize = 800;
 
  // floor 
  push();
  rotateX(HALF_PI);
  ambientMaterial(255, 255, 255);
  plane(roomSize, roomSize);
  pop();
 
  //ceiling
  push();
  translate(0, -200, 0);
  rotateX(HALF_PI);
  ambientMaterial(215, 218, 222);
  plane(roomSize, roomSize);
  pop();
 
  // defining ceiling lights
  drawCeilingLights();
 
  //walls
  let wallColor = [248, 246, 242];
  push();
  translate(0, 0, -roomSize / 2);
  ambientMaterial(...wallColor);
  plane(roomSize, 400);
  pop();
 
  push();
  translate(-roomSize / 2, 0, 0);
  rotateY(HALF_PI);
  ambientMaterial(...wallColor);
  plane(roomSize, 400);
  pop();
 
  push();
  translate(roomSize / 2, 0, 0);
  rotateY(HALF_PI);
  ambientMaterial(...wallColor);
  plane(roomSize, 400);
  pop();
 
  placeArt();
}
 
// ceiling lights
function drawCeilingLights() {
  let ceilY = -197;
  let fixtureW = 60;
  let fixtureD = 20;
  let fixtureH = 6;
 
  let positions = [[-200, -220], [0, -220], [200, -220]];
 
  for (let [fx, fz] of positions) {
    // dark box
    push();
    translate(fx, ceilY, fz);
    ambientMaterial(55, 55, 60);
    box(fixtureW, fixtureH, fixtureD);
    pop();
 
    // glowing box
    push();
    translate(fx, ceilY + fixtureH / 2 + 0.5, fz);
    noLights();
    fill(255, 252, 225);
    plane(fixtureW - 6, fixtureD - 4);
    lights();
    pop();
  }
}
 
// art placement
function placeArt() {
  let spacing = 150;
  for (let i = 0; i < 5; i++) {
    let x = -300 + i * spacing;
    drawArt(x, -50, -390, imgs[i]);
  }
  for (let i = 5; i < 7; i++) {
    let z = -200 + (i - 5) * 200;
    drawArtRight(390, -50, z, imgs[i]);
  }
}
 
function drawArt(x, y, z, img) {
  push();
  translate(x, y, z);
  let w = 110;
  let h = w * (img.height / img.width);
  push();
  translate(0, 0, 2);
  noLights();
  texture(img);
  plane(w, h);
  lights();
  pop();
  pop();
}
 
function drawArtRight(x, y, z, img) {
  push();
  translate(x, y, z);
  rotateY(-HALF_PI);
  let w = 110;
  let h = w * (img.height / img.width);
  push();
  translate(0, 0, 2);
  noLights();
  texture(img);
  plane(w, h);
  lights();
  pop();
  pop();
}
 
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}