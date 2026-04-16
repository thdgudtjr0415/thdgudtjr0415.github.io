// ========================================
// Language Toggle
// ========================================
(function() {
  const savedLang = localStorage.getItem('portfolio-lang') || 'ko';

  function setLanguage(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-ko]').forEach(el => {
      el.textContent = el.getAttribute('data-' + lang) || el.getAttribute('data-ko');
    });
    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    localStorage.setItem('portfolio-lang', lang);
  }

  document.addEventListener('DOMContentLoaded', function() {
    setLanguage(savedLang);

    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
  });
})();

// ========================================
// Scroll Reveal
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

// ========================================
// Dynamic Coordinates (decorative)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  const coordsBR = document.querySelector('.coords-br');
  if (!coordsBR) return;

  document.addEventListener('mousemove', (e) => {
    const x = String(e.clientX).padStart(4, '0');
    const y = String(e.clientY).padStart(4, '0');
    coordsBR.textContent = `X:${x} / Y:${y}`;
  });
});
