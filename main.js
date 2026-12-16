/* Horizon Travels - shared interactions (Phase 3) */
document.addEventListener('DOMContentLoaded', () => {
  // Feature 1: user-controlled dark theme. Preference is kept only in this browser.
  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    const savedTheme = localStorage.getItem('horizon-theme');
    if (savedTheme === 'dark') document.body.classList.add('dark-theme');
    const updateThemeButton = () => {
      const dark = document.body.classList.contains('dark-theme');
      themeButton.textContent = dark ? '☀️ Light mode' : '🌙 Dark mode';
      themeButton.setAttribute('aria-pressed', String(dark));
    };
    updateThemeButton();
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      localStorage.setItem('horizon-theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
      updateThemeButton();
    });
  }

  // Feature 2: accessible FAQ expand/collapse controls.
  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const answer = button.nextElementSibling;
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      answer.hidden = expanded;
    });
  });
});
