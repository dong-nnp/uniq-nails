// Keep old homepage section links working after moving their content to separate pages.
const formerSections = new Map([
  ['#services', '/services'],
  ['#promotions', '/promotions'],
  ['#party', '/host-a-party'],
  ['#gallery', '/gallery'],
  ['#hours', '/business-hours'],
  ['#contact', '/contact'],
]);
const movedPage = formerSections.get(window.location.hash);

if (movedPage && ['/', '/index.html'].includes(window.location.pathname)) {
  window.location.replace(movedPage + window.location.search);
}

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const siteHeader = document.querySelector('.site-header');

const updateHeaderOnScroll = () => {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
};

updateHeaderOnScroll();
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });

menuButton?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
