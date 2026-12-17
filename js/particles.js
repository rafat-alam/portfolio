"use strict";

// Adjust density and timing here. Small screens use fewer rings.
const settings = {
  backgroundDots: 950,
  desktopRings: 520,
  mobileRings: 370,
  dotsPerRing: 88,
  frameIntervalMs: 32,
  pointerSensitivity: 0.85,
  easing: 0.06,
};

const canvas = document.querySelector(".art canvas");
const context = canvas.getContext("2d");
const pauseButton = document.querySelector("#pause");
const { sin, cos, PI, random, hypot, floor } = Math;
const fullCircle = 2 * PI;

let running = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let frameId;
let size;
let elapsed = 0;
let previousFrame = 0;
const target = { x: 0, y: 0 };
const rotation = { x: 0, y: 0 };

// Reuse the same positions and colors so particles do not flicker.
const dust = Array.from({ length: settings.backgroundDots }, () => ({
  x: random(),
  y: random(),
  brightness: random(),
}));

const palette = Array.from({ length: 80 }, (_, index) => {
  const value = index / 79;
  const red = floor(15 + 164 * value ** 2);
  const green = floor(124 + 131 * value);
  const blue = floor(110 + 111 * value);
  const alpha = 0.09 + 0.91 * value;
  return "rgba(" + [red, green, blue, alpha].join(", ") + ")";
});

function drawBackground(scale) {
  for (const point of dust) {
    const x = (point.x - 0.5) * 8.6;
    const y = (point.y - 0.5) * 8.6;
    const fade = 1 - (x * x + y * y) / 19;
    if (fade < 0) continue;

    const driftX = sin(elapsed * 0.3 + point.y * 10) * 0.12;
    const driftY = cos(elapsed * 0.3 + point.x * 8) * 0.12;
    const width = (0.006 + point.brightness * 0.016) * scale;
    context.fillStyle = palette[floor(67 * fade * point.brightness)];
    context.fillRect(
      (x + driftX) * scale + size / 2,
      (y + driftY) * scale + size / 2,
      width,
      width
    );
  }
}

function drawKnot(scale) {
  const turn = 0.36 + 0.18 * sin(elapsed * 0.31) + rotation.y;
  const tilt = 0.38 + 0.22 * sin(elapsed * 0.47) + rotation.x;
  const cosTurn = cos(turn);
  const sinTurn = sin(turn);
  const cosTilt = cos(tilt);
  const sinTilt = sin(tilt);
  const rings = canvas.clientWidth < 500 ? settings.mobileRings : settings.desktopRings;

  for (let i = 0; i < rings; i++) {
    // Follow a trefoil curve and place a ring perpendicular to its tangent.
    const t = (i / rings + elapsed * 0.009) * fullCircle;
    const x = sin(t) + 2 * sin(2 * t);
    const y = cos(t) - 2 * cos(2 * t);
    const z = -1.13 * sin(3 * t);
    const radius = 0.82 + 0.07 * sin(t * 6 + elapsed);

    const dx = cos(t) + 4 * cos(2 * t);
    const dy = -sin(t) + 4 * sin(2 * t);
    const dz = -3.39 * cos(3 * t);
    const horizontal = hypot(dx, dy);
    const length = hypot(horizontal, dz);
    const u = -dy / horizontal;
    const v = dx / horizontal;
    const w = dz / length;

    for (let j = 0; j < settings.dotsPerRing; j++) {
      const angle = j * fullCircle / settings.dotsPerRing + t * 3 + elapsed * 0.23;
      const a = cos(angle);
      const b = sin(angle);
      const nx = u * a - v * w * b;
      const ny = v * a + u * w * b;
      const nz = horizontal / length * b;

      // Rotate into camera space. Dim the back of the tube to show depth.
      const px = x + radius * nx;
      const py = (y + radius * ny) * cosTilt - (z + radius * nz) * sinTilt;
      const depth = (y + radius * ny) * sinTilt + (z + radius * nz) * cosTilt;
      const facing = ny * sinTilt + nz * cosTilt;
      const shimmer = 0.13 * sin(t * 9 - elapsed) + 0.11 * cos(j * 0.5);
      const light = (0.52 + 0.18 * depth + shimmer) * (facing < -0.1 ? 0.24 : 1);
      const intensity = Math.min(1, light);
      if (intensity < 0.025) continue;

      const dot = scale * (0.011 + 0.015 * intensity);
      context.fillStyle = palette[floor(79 * intensity)];
      context.fillRect(
        size / 2 + (px * cosTurn - py * sinTurn) * scale,
        size * 0.51 + (px * sinTurn + py * cosTurn) * scale,
        dot,
        dot
      );
    }
  }
}

function draw() {
  const scale = size / 9.3;
  context.clearRect(0, 0, size, size);
  context.globalCompositeOperation = "lighter";
  drawBackground(scale);
  drawKnot(scale);
}

function resizeCanvas() {
  size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 2));
  canvas.width = size;
  canvas.height = size;
  draw();
}

canvas.addEventListener("pointermove", (event) => {
  target.x = (event.offsetY / canvas.clientHeight - 0.5) * settings.pointerSensitivity;
  target.y = (event.offsetX / canvas.clientWidth - 0.5) * settings.pointerSensitivity;
});

canvas.addEventListener("pointerleave", () => {
  target.x = 0;
  target.y = 0;
});

function animate(now) {
  const delta = now - previousFrame;
  if (delta >= settings.frameIntervalMs && window.scrollY < window.innerHeight) {
    elapsed += Math.min(60, delta) / 1000;
    previousFrame = now;
    rotation.x += (target.x - rotation.x) * settings.easing;
    rotation.y += (target.y - rotation.y) * settings.easing;
    draw();
  }
  frameId = requestAnimationFrame(animate);
}

function updatePlayback() {
  document.body.classList.toggle("paused", !running);
  pauseButton.setAttribute("aria-label", running ? "Pause animation" : "Play animation");
  const icon = running ? "M9 6v12m6-12v12" : "M7 5v14l11-7Z";
  pauseButton.querySelector("path").setAttribute("d", icon);

  cancelAnimationFrame(frameId);
  if (running) frameId = requestAnimationFrame(animate);
}

pauseButton.addEventListener("click", () => {
  running = !running;
  updatePlayback();
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
updatePlayback();
