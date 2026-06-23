/* ═══════════════════════════════════════════
   DEEPALAKSHMI M – PORTFOLIO SCRIPT
═══════════════════════════════════════════ */

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initReveal();
    animateSkillBars();
  }, 2600);
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});
navLinks?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── CUSTOM CURSOR ── */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
});

(function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a,button,[class*="card"],[class*="btn"],[class*="soft-skill"]').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ── CURSOR SPARKLE TRAILS ── */
let trailTimer = 0;
document.addEventListener('mousemove', e => {
  const now = Date.now();
  if (now - trailTimer < 60) return;
  trailTimer = now;
  const span = document.createElement('span');
  span.style.cssText = `
    position:fixed;left:${e.clientX}px;top:${e.clientY}px;
    width:4px;height:4px;border-radius:50%;pointer-events:none;z-index:9990;
    background:${Math.random() > .5 ? '#f5c842' : '#06b6d4'};
    transform:translate(-50%,-50%);opacity:.9;
    transition:transform 0.6s ease,opacity 0.6s ease;
  `;
  document.body.appendChild(span);
  requestAnimationFrame(() => {
    span.style.transform = `translate(${(Math.random()-0.5)*60}px, ${(Math.random()-0.5)*60 - 30}px) scale(0)`;
    span.style.opacity = '0';
  });
  setTimeout(() => span.remove(), 700);
});

/* ── STARFIELD ── */
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let W, H, stars = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function initStars() {
  stars = Array.from({length: 220}, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.5 + 0.2,
    alpha: Math.random(),
    speed: Math.random() * 0.015 + 0.003,
    drift: (Math.random() - 0.5) * 0.08,
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, W, H);
  stars.forEach(s => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0) s.speed = -s.speed;
    s.x += s.drift;
    if (s.x > W) s.x = 0; if (s.x < 0) s.x = W;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${Math.max(0, Math.min(1, s.alpha))})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas(); initStars(); drawStars();
window.addEventListener('resize', () => { resizeCanvas(); initStars(); });

/* ── PARALLAX ── */
document.addEventListener('mousemove', e => {
  const cx = (e.clientX / window.innerWidth - 0.5);
  const cy = (e.clientY / window.innerHeight - 0.5);
  document.querySelectorAll('.parallax-layer').forEach(layer => {
    const speed = parseFloat(layer.dataset.speed || 0.2);
    layer.style.transform = `translate(${cx * speed * 60}px, ${cy * speed * 60}px)`;
  });
  const photo = document.getElementById('hero-photo');
  if (photo) photo.style.transform = `rotateY(${cx * 8}deg) rotateX(${-cy * 8}deg)`;
});

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
const progressBar = document.querySelector('.nav-progress-bar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.width = (scrollTop / docH * 100) + '%';
  navbar.classList.toggle('scrolled', scrollTop > 60);

  // active link highlight
  document.querySelectorAll('.section').forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      const id = sec.id;
      document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle('active', a.dataset.section === id);
      });
    }
  });
});

/* ── REVEAL ON SCROLL ── */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-item').forEach(el => obs.observe(el));
}

/* ── SKILL BARS ── */
function animateSkillBars() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.dataset.width;
        e.target.style.width = w + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.skill-fill').forEach(el => obs.observe(el));
}

/* ── CONTACT FORM ── */
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = document.getElementById('btn-send');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = 'linear-gradient(135deg,#06b6d4,#7c3aed)';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.textContent = 'Send Message ✦';
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 3000);
});

/* ── HERO PHOTO TILT RESET ── */
document.getElementById('hero-photo')?.addEventListener('mouseleave', () => {
  document.getElementById('hero-photo').style.transform = 'rotateY(0) rotateX(0)';
});

/* ── MAGNETIC BUTTONS ── */
document.querySelectorAll('.btn-primary,.btn-outline').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top  + r.height / 2);
    btn.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px) translateY(-3px)`;
  });
  btn.addEventListener('mouseleave', () => btn.style.transform = '');
});

/* ── SMOOTH NAV CLICK ── */
document.querySelectorAll('.nav-link, .hero-cta a').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── CERT CARD HOVER GLOW ── */
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(245,200,66,.08) 0%, rgba(255,255,255,.03) 60%)`;
  });
  card.addEventListener('mouseleave', () => card.style.background = '');
});

/* ── PROJECT CARD 3D TILT ── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientY - r.top  - r.height / 2) / r.height * -12;
    const y = (e.clientX - r.left - r.width  / 2) / r.width  *  12;
    card.style.transform = `rotateX(${x}deg) rotateY(${y}deg) translateY(-6px)`;
    card.style.transition = 'transform .05s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .4s ease';
  });
});
