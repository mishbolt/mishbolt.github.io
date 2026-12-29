const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
}

let saved;
try { saved = localStorage.getItem('mb-theme'); } catch {}
setTheme(saved === 'dark' ? 'dark' : 'light');

toggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
  try { localStorage.setItem('mb-theme', root.dataset.theme); } catch {}
});

document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});
