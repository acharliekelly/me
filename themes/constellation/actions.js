const sky = document.getElementById('sky');
const stars = document.getElementById('stars');
const line = document.querySelector('#theme_container polyline');
const patterns = [
  '126,333 211,170 280,212 367,111 457,290 324,447 126,333 280,212 457,290',
  '96,273 168,372 221,277 280,412 342,149 391,303 495,214',
  '121,192 251,133 390,221 471,172 440,343 310,465 158,376 121,192 440,343',
  '100,303 208,238 322,322 393,180 492,208 322,322 365,450 208,238',
  '300,85 423,195 472,331 307,482 134,353 168,225 300,85 307,482 168,225 423,195'
];

for (let i = 0; i < 450; i++) {
  const dot = document.createElementNS(sky.namespaceURI, 'circle');
  dot.setAttribute('cx', Math.random() * 600);
  dot.setAttribute('cy', Math.random() * 600);
  dot.setAttribute('r', .4 + Math.random() ** 4 * 1.4);
  sky.append(dot);
}

function draw(index) {
  line.setAttribute('points', patterns[index % patterns.length]);
  stars.replaceChildren();
  for (const point of line.points) {
    const star = document.createElementNS(sky.namespaceURI, 'path');
    star.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ')');
    star.setAttribute('d', 'M0 -15 Q1 -1 11 0 Q1 1 0 15 Q-1 1 -11 0 Q-1 -1 0 -15');
    stars.append(star);
  }
}

document.querySelectorAll('nav a').forEach((link, index) => {
  for (const event of ['mouseenter', 'focus', 'pointerdown']) {
    link.addEventListener(event, () => draw(index));
  }
});
draw(0);
