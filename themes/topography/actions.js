const contours = document.querySelector('#theme_container g');

function draw(phase) {
  contours.replaceChildren();
  // Sample nested loops with shared waves so adjacent contours follow each other.
  for (let level = 1; level <= 65; level++) {
    const points = [];
    const radius = 6 * level;
    for (let i = 0; i < 240; i++) {
      const angle = i * Math.PI / 120;
      const r = radius * (1 + .19 * Math.sin(3 * angle + phase + level / 25)
        + .095 * Math.cos(5 * angle - phase) + .045 * Math.sin(9 * angle + level / 15));
      const x = 300 + r * Math.cos(angle);
      const y = 300 + r * Math.sin(angle);
      points.push(x.toFixed(1) + ',' + y.toFixed(1));
    }
    const line = document.createElementNS(contours.namespaceURI, 'polygon');
    line.setAttribute('points', points.join(' '));
    line.setAttribute('stroke-width', level % 5 ? .8 : 2);
    contours.append(line);
  }
}

document.querySelectorAll('nav a').forEach((link, index) => {
  for (const event of ['mouseenter', 'focus', 'pointerdown']) {
    link.addEventListener(event, () => draw(index));
  }
});
draw(0);
