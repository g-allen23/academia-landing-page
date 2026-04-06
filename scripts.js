// Custom cursor
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");
let cx = 0,
  cy = 0,
  rx = 0,
  ry = 0;

document.addEventListener("mousemove", (e) => {
  cx = e.clientX;
  cy = e.clientY;
  cursor.style.left = cx + "px";
  cursor.style.top = cy + "px";
});

const lerp = (a, b, t) => a + (b - a) * t;
function animateRing() {
  rx = lerp(rx, cx, 0.12);
  ry = lerp(ry, cy, 0.12);
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animateRing);
}
animateRing();

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

reveals.forEach((el) => observer.observe(el));

// Stagger siblings
document.querySelectorAll(".feature-card").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll(".modality-card").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.12}s`;
});
document.querySelectorAll(".testimonial-card").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.12}s`;
});
document.querySelectorAll(".gallery-item").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.08}s`;
});
