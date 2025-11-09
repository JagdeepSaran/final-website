// 1) simple fade-in on the title
const title = document.getElementById("title");
title.style.opacity = 0;
let f = 0;
const fade = () => {
  f += 0.02;
  title.style.opacity = Math.min(1, f);
  if (f < 1) requestAnimationFrame(fade);
};
requestAnimationFrame(fade);

// 2) bouncing music note animation using requestAnimationFrame
const note = document.getElementById("note");
let x = 0, dx = 3; // position & speed
let going = false;
function step() {
  if (!going) return;
  const max = window.innerWidth - 60; // keep inside screen
  x += dx;
  if (x < 0 || x > max) dx *= -1; // bounce on edges
  note.style.transform = `translateX(${x}px)`;
  requestAnimationFrame(step);
}

// button to start/stop the animation
const btn = document.getElementById("startBtn");
btn.addEventListener("click", () => {
  going = !going;
  btn.textContent = going ? "Stop Animation" : "Start Animation";
  if (going) requestAnimationFrame(step);
});

// footer year
document.getElementById("year").textContent = new Date().getFullYear();