/* ─────────────────────────────────────────────
   script.js – Portfolio interactivity
───────────────────────────────────────────── */

/* ── NAVBAR: scroll effect + active links ── */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  // scrolled class
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // active highlight
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* ── HAMBURGER MENU ────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

// close on link click
mobileNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

/* ── TYPING EFFECT ──────────────────────── */
const roles = [
  'Python Full Stack Developer',
  'Django Web Developer',
  'Problem Solver',
];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const roleEl = document.getElementById('roleText');

function typeRole() {
  if (!roleEl) return;
  const current = roles[roleIdx];
  const displayed = isDeleting
    ? current.substring(0, charIdx--)
    : current.substring(0, charIdx++);
  roleEl.textContent = displayed;

  let delay = isDeleting ? 40 : 80;
  if (!isDeleting && charIdx === current.length + 1) {
    delay = 2000; isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeRole, delay);
}
typeRole();

/* ── PARTICLE CANVAS ────────────────────── */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;

function resizeCanvas() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r = Math.random() * 1.5 + 0.4;
    this.opacity = Math.random() * 0.4 + 0.1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(167,139,250,${this.opacity})`;
    ctx.fill();
  }
}

for (let i = 0; i < 90; i++) particles.push(new Particle());

function drawLines() {
  const maxDist = 130;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < maxDist) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(124,58,237,${0.15 * (1 - dist / maxDist)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawLines();
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ── INTERSECTION OBSERVER: fade-in ─────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

// Animate cards and timeline
document.querySelectorAll('.glass-card, .timeline-item, .edu-card, .cert-card').forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  observer.observe(el);
});

/* ── CONTACT FORM ────────────────────────── */
const form = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Web3Forms requires an access key to send the email directly
  // Create an account at https://web3forms.com to get your key
  const ACCESS_KEY = "01d9904f-0e5c-4b3a-9f37-54f6402e9ced";

  const name = document.getElementById('nameInput').value.trim();
  const email = document.getElementById('emailInput').value.trim();
  const message = document.getElementById('messageInput').value.trim();

  if (!name || !email || !message) return;

  const formData = new FormData(form);
  formData.append("access_key", ACCESS_KEY);

  sendBtn.textContent = 'Sending...';
  sendBtn.disabled = true;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      sendBtn.textContent = '✓ Message Sent!';
      sendBtn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
      form.reset();
    } else {
      console.error(data);
      sendBtn.textContent = 'Error sending';
      sendBtn.style.background = '#ef4444';
    }
  } catch (error) {
    console.error(error);
    sendBtn.textContent = 'Error sending';
    sendBtn.style.background = '#ef4444';
  }

  setTimeout(() => {
    sendBtn.textContent = 'Send Message';
    sendBtn.disabled = false;
    sendBtn.style.background = '';
  }, 4000);
});

/* ── SMOOTH HOVER TILT on project cards ─── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-4px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── SCROLL-TO-TOP on logo click ──────── */
document.querySelector('.nav-logo').addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
