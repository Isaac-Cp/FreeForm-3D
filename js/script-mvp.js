// ===== TRANSLATIONS =====
const translations = {
  en: {
    'nav.about': 'About',
    'nav.how': 'How It Works',
    'nav.features': 'Technology',
    'nav.contact': 'Contact',
    'cta.start': 'Start Designing',
    'cta.learn': 'Learn More',
    'cta.try': 'Try a Sample Design',
    'cta.submit': 'Send Request',
  },
  it: {
    'nav.about': 'Chi siamo',
    'nav.how': 'Come funziona',
    'nav.features': 'Tecnologia',
    'nav.contact': 'Contatto',
    'cta.start': 'Inizia a progettare',
    'cta.learn': 'Scopri di più',
    'cta.try': 'Prova un design di esempio',
    'cta.submit': 'Invia richiesta',
  }
};

// ===== LANGUAGE SWITCHING =====
let currentLanguage = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('lang', lang);

  // toggle data-lang sections
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.hidden = el.getAttribute('data-lang') !== lang;
  });

  // replace i18n keys
  document.querySelectorAll('[data-i18n-key]').forEach(el => {
    const key = el.getAttribute('data-i18n-key');
    const text = (translations[lang] && translations[lang][key]) || el.textContent;
    el.textContent = text;
  });

  // update language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const is = btn.getAttribute('data-lang') === lang;
    btn.setAttribute('aria-selected', is ? 'true' : 'false');
  });

  // update year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
  const yearIt = document.getElementById('year-it');
  if (yearIt) yearIt.textContent = new Date().getFullYear();
}

// Language button listeners
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    setLanguage(btn.getAttribute('data-lang'));
  });
});

// Initialize language on page load
window.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLanguage);
});

// ===== SPLINE 3D BACKGROUND =====

// ===== SMOOTH SCROLL BEHAVIOR =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== FORM HANDLING (Demo) =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your interest! We\'ll be in touch soon.');
    contactForm.reset();
  });
}

// ===== INITIALIZATION =====
window.addEventListener('DOMContentLoaded', () => {
  // Set initial year in footer
  const year = new Date().getFullYear();
  document.getElementById('year').textContent = year;
  const yearIt = document.getElementById('year-it');
  if (yearIt) yearIt.textContent = year;
});

// Initialize language immediately for fast render
setLanguage(currentLanguage);
