const drawing = document.querySelector('svg g');
const links = [...document.querySelectorAll('nav a')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Each ellipse travels around a circle while its long axis turns.
// Half turns close the pattern because an ellipse has two identical ends.
const turns = [2.5, 1.5, 3, 2, 3.5, 4];
const rings = Array.from({ length: 180 }, () => {
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
  ring.setAttribute('rx', 194);
  ring.setAttribute('ry', 78);
  drawing.append(ring);
  return ring;
});

function draw() {
  const active = links.find(link => link.matches(':hover')) ||
                 links.find(link => link.matches(':focus-visible'));
  const spin = turns[links.indexOf(active) + 1];

  rings.forEach((ring, i) => {
    const angle = 360 * i / rings.length;
    ring.setAttribute('transform',
      `rotate(${angle}) translate(178 0) rotate(${angle * (spin - 1) + 30})`);
  });
}

function updateMotion() {
  drawing.getAnimations().forEach(animation => animation.cancel());
  if (!reducedMotion.matches) {
    drawing.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
      { duration: 120000, iterations: Infinity });
  }
}

for (const link of links) {
  for (const event of ['mouseenter', 'mouseleave', 'focus', 'blur']) {
    link.addEventListener(event, draw);
  }
}
reducedMotion.addEventListener('change', updateMotion);
draw();
updateMotion();
