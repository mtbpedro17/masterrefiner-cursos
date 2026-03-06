/* ═══════════════════════════════════════
   MASTERREFINER — main.js
   ═══════════════════════════════════════ */

// ════════════════════════════
// CLICK COUNTERS
// ════════════════════════════
let counts = {
  workshop:  parseInt(localStorage.getItem('mr_workshop')  || '0'),
  formacoes: parseInt(localStorage.getItem('mr_formacoes') || '0')
};

function trackClick(type) {
  counts[type]++;
  try { localStorage.setItem('mr_' + type, counts[type]); } catch(e) {}
  updateCounters();
}

function updateCounters() {
  ['workshop', 'formacoes'].forEach(type => {
    document.querySelectorAll('[data-counter="' + type + '"]').forEach(el => {
      el.textContent = counts[type];
    });
  });
}

updateCounters();


// ════════════════════════════
// COUNTDOWN
// ════════════════════════════
function updateCountdown() {
  const target = new Date('2026-03-28T08:00:00');
  const now    = new Date();
  const diff   = target - now;

  const pad = n => String(Math.max(0, n)).padStart(2, '0');

  if (diff <= 0) {
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id => {
      document.getElementById(id).textContent = '00';
    });
    return;
  }

  document.getElementById('cd-days').textContent  = pad(Math.floor(diff / 86400000));
  document.getElementById('cd-hours').textContent = pad(Math.floor((diff % 86400000) / 3600000));
  document.getElementById('cd-mins').textContent  = pad(Math.floor((diff % 3600000)  / 60000));
  document.getElementById('cd-secs').textContent  = pad(Math.floor((diff % 60000)    / 1000));
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ════════════════════════════
// MODAL — INSCRIÇÃO
// ════════════════════════════
let currentParticular = 0;
let currentEmpresa    = 0;

function formatKz(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' Kz';
}

function openModal(title, particular, empresa) {
  currentParticular = particular;
  currentEmpresa    = empresa;

  document.getElementById('modal-title').textContent    = title;
  document.getElementById('modal-subtitle').textContent = 'Seleccione o tipo de inscrição';
  document.getElementById('price-particular').innerHTML = formatKz(particular) + '<small>por pessoa</small>';
  document.getElementById('price-empresa').innerHTML    = formatKz(empresa)    + '<small>por colaborador</small>';
  document.getElementById('payment-section').classList.remove('visible');
  document.getElementById('modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
  document.body.style.overflow = '';
}

function selectType(type) {
  const amount = type === 'particular' ? currentParticular : currentEmpresa;
  const ref    = Math.floor(Math.random() * 900000000 + 100000000);

  document.getElementById('pay-ref').textContent       = ref;
  document.getElementById('pay-amount').textContent    = formatKz(amount);
  document.getElementById('modal-subtitle').textContent = type === 'particular' ? 'Inscrição Individual' : 'Inscrição Empresarial';
  document.getElementById('payment-section').classList.add('visible');
}

// Fechar modal ao clicar fora
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Fechar modal com ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});


// ════════════════════════════
// NAV — SCROLL & HAMBURGER
// ════════════════════════════
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 50
    ? 'rgba(5,5,5,0.97)'
    : 'rgba(10,10,10,0.85)';
});

const hamburger  = document.getElementById('nav-hamburger');
const navLinks   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Fechar menu ao clicar num link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


// ════════════════════════════
// SCROLL REVEAL
// ════════════════════════════
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});
