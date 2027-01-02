

function isDev() {
  return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
}

function getLogo() {
  return isDev() ? 'logo_dev.png' : 'logo.png';
}

document.addEventListener('DOMContentLoaded', () => { 
  const logo = document.querySelector('link[rel="icon"]');
  if (logo) {
    logo.href = getLogo();
  }
});
