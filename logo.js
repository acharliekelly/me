

function isDev() {
  return process.env.NODE_ENV === 'development' || 
    window.location.hostname == 'localhost';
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
