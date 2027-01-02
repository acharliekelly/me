// The first theme is the default. Each name matches a folder under themes/.
const themes = [
  'og', 
  'geometry', 
  'topography', 
  'constellation', 
  'bauhaus'
];

const requested = new URLSearchParams(location.search).get('theme');
const index = Math.max(0, themes.indexOf(requested));
const folder = 'themes/' + themes[index];
const next = themes[(index + 1) % themes.length];

const themeLink = document.getElementById('theme_link');
themeLink.href = '?theme=' + next;
themeLink.title = 'Next theme: ' + next;
document.getElementById('theme_style').href = folder + '/style.css';

async function loadTheme() {
  const response = await fetch(folder + '/container.html');
  if (!response.ok) throw new Error('Could not load ' + folder + ': ' + response.status);
  document.getElementById('theme_container').innerHTML = await response.text();

  const script = document.createElement('script');
  script.src = folder + '/actions.js';
  document.body.append(script);
}

loadTheme().catch(console.error);
