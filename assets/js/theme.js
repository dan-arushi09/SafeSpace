// File: assets/js/theme.js

const toggleBtn = document.getElementById('dark-toggle');
const root = document.documentElement;
const darkClass = 'dark';
const storageKey = 'safespace-theme';

// Function to update icon based on current theme
function updateIcon(isDark) {
  toggleBtn.textContent = isDark ? '🌞' : '🌙';  // 🌞 for dark mode, 🌙 for light mode
}

// Load theme preference on page load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem(storageKey);
  const isDark = savedTheme === 'dark';

  if (isDark) {
    root.classList.add(darkClass);
  }

  updateIcon(isDark);
});

// Toggle theme and update preference/icon
toggleBtn.addEventListener('click', () => {
  const isDark = root.classList.toggle(darkClass);
  localStorage.setItem(storageKey, isDark ? 'dark' : 'light');
  updateIcon(isDark);
});
