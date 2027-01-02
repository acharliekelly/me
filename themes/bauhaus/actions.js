const poster = document.querySelector('#theme_container g');
const compositions = [
  'rotate(0 300 300)',
  'rotate(90 300 300)',
  'translate(600 0) scale(-1 1)',
  'rotate(180 300 300)',
  'rotate(270 300 300)'
];

function draw(index) {
  poster.setAttribute('transform', compositions[index % compositions.length]);
}

document.querySelectorAll('nav a').forEach((link, index) => {
  for (const event of ['mouseenter', 'focus', 'pointerdown']) {
    link.addEventListener(event, () => draw(index));
  }
});
draw(0);
