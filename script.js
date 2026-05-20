/* =====================
   SCROLL REVEAL
===================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* =====================
   HEADER SCROLL
===================== */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});


/* =====================
   HAMBURGER MENU
===================== */
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});


/* =====================
   MENU TABS
===================== */
const catBtns = document.querySelectorAll('.cat-btn');
const menuSecciones = document.querySelectorAll('.menu-seccion');

catBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    catBtns.forEach(b => b.classList.remove('active'));
    menuSecciones.forEach(s => s.classList.remove('active'));

    btn.classList.add('active');
    const target = document.getElementById('cat-' + btn.dataset.cat);
    target.classList.add('active');

    target.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });
  });
});


/* =====================
   GALERÍA LIGHTBOX
===================== */
function openLightbox(el) {
  const src = el.querySelector('img').src;
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

document.getElementById('lightbox-img').addEventListener('click', (e) => {
  e.stopPropagation();
});


/* =====================
   CONTADOR ANIMADO
===================== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let count = 0;

  const timer = setInterval(() => {
    count++;
    current += increment;
    if (count >= steps) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, duration / steps);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsSection = document.querySelector('.stats-container');
if (statsSection) statsObserver.observe(statsSection);


/* =====================
   ACTIVE NAV EN SCROLL
===================== */
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      nav.querySelectorAll('a').forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + id ? '#ff4d00' : '';
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));
