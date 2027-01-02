const links = document.querySelectorAll('nav a');
const images = document.querySelectorAll('.preview-container img');

function showPreview(key) {
  images.forEach(image => {
    image.hidden = image.dataset.key !== key;
  });
}

links.forEach(link => {
  link.addEventListener('mouseenter', () => showPreview(link.dataset.key));
  link.addEventListener('focus', () => showPreview(link.dataset.key));
  link.addEventListener('pointerdown', () => showPreview(link.dataset.key));
});

if (links.length) showPreview(links[0].dataset.key);
