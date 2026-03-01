'use strict';

/* ---------- NAVBAR: scroll shadow ---------- */
const navbar = document.getElementById('navbar');
if (navbar) {
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- MOBILE MENU ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    })
  );
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });
}

/* ---------- SCROLL REVEAL ---------- */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => ro.observe(el));
}

/* ---------- BACK TO TOP ---------- */
const btt = document.getElementById('backToTop');
if (btt) {
  window.addEventListener('scroll', () =>
    btt.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- STAT COUNTER ---------- */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  const suffix = el.closest('.stat-num')?.textContent?.replace(/\d/g,'').trim() || '+';
  const ro = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    ro.disconnect();
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.8 });
  ro.observe(el);
});

/* ---------- PHONE FORMATTER ---------- */
const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '');
    if (v.length >= 10)      v = `(${v.slice(0,3)}) ${v.slice(3,6)}-${v.slice(6,10)}`;
    else if (v.length >= 6)  v = `(${v.slice(0,3)}) ${v.slice(3,6)}-${v.slice(6)}`;
    else if (v.length >= 3)  v = `(${v.slice(0,3)}) ${v.slice(3)}`;
    e.target.value = v;
  });
}

/* ---------- ENROLL FORM ---------- */
const form    = document.getElementById('enrollForm');
const success = document.getElementById('formSuccess');
if (form && success) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(f => {
      f.style.borderColor = '';
      if (!f.value.trim()) { f.style.borderColor = '#E53935'; valid = false; }
    });
    if (!valid) return;

    const btn = form.querySelector('[type="submit"]');
    btn.textContent = 'Sending… 🌻';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1200);
  });
  form.querySelectorAll('input,select,textarea').forEach(f =>
    f.addEventListener('input', () => f.style.borderColor = ''));
}

/* ---------- PROGRAM CARD ACCORDION ---------- */
window.toggleCard = function(id) {
  const card = document.getElementById(id);
  if (!card) return;
  const isOpen = card.classList.contains('open');
  // close all first
  document.querySelectorAll('.prog-card.open').forEach(c => c.classList.remove('open'));
  // open if wasn't open
  if (!isOpen) card.classList.add('open');
};

/* ---------- SCHEDULE BLOCK EXPAND ---------- */
window.toggleSched = function(el) {
  el.classList.toggle('expanded');
};
