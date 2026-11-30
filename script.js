(() => {
  const langButton = document.getElementById('languageButton');
  let currentLanguage = 'en';

  function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
    langButton.textContent = language === 'en' ? 'عربي' : 'English';
    document.querySelectorAll('[data-en][data-ar]').forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
  }
  langButton.addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'ar' : 'en'));

  const menuButton = document.getElementById('menuButton');
  const mainNav = document.getElementById('mainNav');
  menuButton.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  // Reveal cards gently as they enter the viewport.
  const revealItems = document.querySelectorAll('.reveal-card');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Image lightbox: every photograph has English and Arabic context.
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDescription = document.getElementById('lightboxDescription');
  const closeLightbox = document.getElementById('lightboxClose');
  let previousFocus = null;
  document.querySelectorAll('.image-open').forEach((button) => {
    button.addEventListener('click', () => {
      previousFocus = button;
      lightboxImage.src = button.dataset.image;
      lightboxImage.alt = `${button.dataset.titleEn} — ${button.dataset.titleAr}`;
      lightboxTitle.innerHTML = `${button.dataset.titleEn}<span lang="ar">${button.dataset.titleAr}</span>`;
      lightboxDescription.innerHTML = `${button.dataset.descEn}<span lang="ar">${button.dataset.descAr}</span>`;
      lightboxTitle.style.fontFamily = currentLanguage === 'ar' ? 'var(--arabic)' : 'var(--serif)';
      lightboxDescription.style.fontFamily = currentLanguage === 'ar' ? 'var(--arabic)' : 'var(--sans)';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeLightbox.focus();
    });
  });
  function hideLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (previousFocus) previousFocus.focus();
  }
  closeLightbox.addEventListener('click', hideLightbox);
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) hideLightbox(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && lightbox.classList.contains('open')) hideLightbox(); });

  // Audio-only atmosphere: one seamless mix made from the supplied clips.
  // Audible autoplay is attempted immediately; some browsers require a first gesture.
  const audio = document.getElementById('ambientAudio');
  audio.volume = 0.32;
  audio.loop = true;
  audio.preload = 'auto';

  const attemptAutoplay = () => {
    if (!audio.paused) return;
    audio.play().catch(() => {
      // Browser autoplay policy may require the visitor's first interaction.
    });
  };

  attemptAutoplay();
  window.addEventListener('pointerdown', attemptAutoplay, { passive: true });
  window.addEventListener('touchstart', attemptAutoplay, { passive: true });
  window.addEventListener('keydown', attemptAutoplay);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) attemptAutoplay();
  });

})();
