const menuButton = document.querySelector('.menu-toggle');
const drawer = document.querySelector('.side-drawer');
const drawerClose = document.querySelector('.drawer-close');
const drawerBackdrop = document.querySelector('[data-drawer-backdrop]');
const drawerLinks = document.querySelectorAll('.drawer-nav a[href^="#"]');
const quickLinks = document.querySelectorAll('.quick-nav a[href^="#"]');
const sectionLinks = [...drawerLinks, ...quickLinks];
const themeButton = document.querySelector('.theme-toggle');
const siteHeader = document.querySelector('.site-header');
const year = document.querySelector('#current-year');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function openDrawer() {
  if (!menuButton || !drawer || !drawerBackdrop) return;
  menuButton.setAttribute('aria-expanded', 'true');
  drawer.setAttribute('aria-hidden', 'false');
  drawer.classList.add('open');
  drawerBackdrop.hidden = false;
  document.body.classList.add('drawer-open');
  const label = menuButton.querySelector('.sr-only');
  if (label) label.textContent = 'Close section guide';
  drawerClose?.focus();
}

function closeDrawer({ restoreFocus = false } = {}) {
  if (!menuButton || !drawer || !drawerBackdrop) return;
  menuButton.setAttribute('aria-expanded', 'false');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.classList.remove('open');
  drawerBackdrop.hidden = true;
  document.body.classList.remove('drawer-open');
  const label = menuButton.querySelector('.sr-only');
  if (label) label.textContent = 'Open section guide';
  if (restoreFocus) menuButton.focus();
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  if (isOpen) closeDrawer();
  else openDrawer();
});

drawerClose?.addEventListener('click', () => closeDrawer({ restoreFocus: true }));
drawerBackdrop?.addEventListener('click', () => closeDrawer({ restoreFocus: true }));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && drawer?.classList.contains('open')) {
    closeDrawer({ restoreFocus: true });
  }
});

document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach((link) => {
  link.addEventListener('click', (event) => {
    const selector = link.getAttribute('href');
    if (!selector || selector === '#') return;
    const target = document.querySelector(selector);
    if (!target) return;

    event.preventDefault();
    closeDrawer();

    if (selector === '#top') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      const contentStart = target.querySelector(':scope > .container') || target;
      const headerHeight = siteHeader?.offsetHeight || 0;
      const destination = contentStart.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top: Math.max(0, destination), behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    window.history.replaceState(null, '', selector);
  });
});

let storedTheme = null;
try {
  storedTheme = localStorage.getItem('portfolio-theme');
} catch (error) {
  storedTheme = null;
}

const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = storedTheme || (systemPrefersDark ? 'dark' : 'light');
document.documentElement.dataset.theme = initialTheme;

if (themeButton) {
  themeButton.setAttribute('aria-label', `Switch to ${initialTheme === 'dark' ? 'light' : 'dark'} theme`);
  themeButton.addEventListener('click', () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch (error) {
      // The theme still changes when storage is unavailable.
    }
    themeButton.setAttribute('aria-label', `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} theme`);
  });
}

if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll('[data-profile-image]').forEach((image) => {
  const photo = image.closest('.profile-photo');
  const showImage = () => {
    if (image.naturalWidth > 0) photo?.classList.add('has-image');
  };
  const showFallback = () => photo?.classList.remove('has-image');

  image.addEventListener('load', showImage);
  image.addEventListener('error', showFallback);
  if (image.complete) showImage();
});

const slider = document.querySelector('[data-slider]');
const slides = [...document.querySelectorAll('[data-slide]')];
const slideDots = [...document.querySelectorAll('[data-slide-dot]')];
const previousSlide = document.querySelector('[data-slide-prev]');
const nextSlide = document.querySelector('[data-slide-next]');
let activeSlide = 0;
let slideTimer = null;

function showSlide(index) {
  if (!slides.length) return;
  activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeSlide;
    slide.classList.toggle('is-active', isActive);
    slide.setAttribute('aria-hidden', String(!isActive));
  });

  slideDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeSlide;
    dot.classList.toggle('is-active', isActive);
    if (isActive) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
}

function stopSlider() {
  if (slideTimer) window.clearInterval(slideTimer);
  slideTimer = null;
}

function startSlider() {
  if (reduceMotion || slides.length < 2) return;
  stopSlider();
  slideTimer = window.setInterval(() => showSlide(activeSlide + 1), 5200);
}

previousSlide?.addEventListener('click', () => {
  showSlide(activeSlide - 1);
  startSlider();
});

nextSlide?.addEventListener('click', () => {
  showSlide(activeSlide + 1);
  startSlider();
});

slideDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.slideDot));
    startSlider();
  });
});

slider?.addEventListener('mouseenter', stopSlider);
slider?.addEventListener('mouseleave', startSlider);
slider?.addEventListener('focusin', stopSlider);
slider?.addEventListener('focusout', startSlider);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopSlider();
  else startSlider();
});

showSlide(0);
startSlider();

const observedSections = [...document.querySelectorAll('main section[id]')];

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visibleEntry) return;
      sectionLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${visibleEntry.target.id}`;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    },
    { rootMargin: '-18% 0px -67% 0px', threshold: [0.04, 0.2] }
  );

  observedSections.forEach((section) => sectionObserver.observe(section));
}
