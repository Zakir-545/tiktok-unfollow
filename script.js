/* =============================================
   UNFOLLOWPRO v2 – ADVANCED SCRIPT
   Developer: Zakir Khan
   ============================================= */

// ── Theme Toggle ────────────────────────────────────
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
}

const saved = localStorage.getItem('theme');
if (saved) {
  setTheme(saved);
} else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
  setTheme('light');
}

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// ── Navbar scroll + active link ──────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active link highlight
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}, { passive: true });

// ── Hamburger / Mobile Menu ──────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ── Dual Cursor Glow ─────────────────────────────────
const cursorGlow = document.getElementById('cursorGlow');
const cursorDot  = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top  = my + 'px';
}, { passive: true });

function animateCursor() {
  cx += (mx - cx) * 0.08;
  cy += (my - cy) * 0.08;
  cursorGlow.style.left = cx + 'px';
  cursorGlow.style.top  = cy + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// ── Floating Particles ───────────────────────────────
const particlesContainer = document.getElementById('particles');
const PARTICLE_COUNT = 20;

for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const colors = ['#ff2d55','#ff6b35','#6c47ff','#00b4ff','#00d4aa'];
  p.style.cssText = `
    left: ${x}%;
    top: ${y}%;
    background: ${colors[Math.floor(Math.random() * colors.length)]};
    --duration: ${6 + Math.random() * 10}s;
    --delay: ${Math.random() * 8}s;
    --tx1: ${(Math.random()-0.5)*200}px;
    --ty1: ${(Math.random()-0.5)*200}px;
    --tx2: ${(Math.random()-0.5)*400}px;
    --ty2: ${(Math.random()-0.5)*400}px;
  `;
  particlesContainer.appendChild(p);
}

// ── Counter Animation ────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  if (!target) return;
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current.toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 20);
}

// ── Intersection Observer ────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;

    if (el.classList.contains('feature-card')) {
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('visible'), delay);
    } else if (el.classList.contains('step')) {
      const idx = Array.from(el.parentNode.children).filter(c => c.classList.contains('step')).indexOf(el);
      setTimeout(() => el.classList.add('visible'), idx * 130);
    } else if (el.dataset.count) {
      animateCounter(el);
    }

    observer.unobserve(el);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.feature-card, .step, [data-count]').forEach(el => observer.observe(el));

// ── Clock Tick Marks Setup ───────────────────────────
function buildClockTicks() {
  const ticks = document.getElementById('clockTicks');
  if (!ticks) return;
  ticks.innerHTML = '';
  for (let i = 0; i < 60; i++) {
    const tick = document.createElement('div');
    const isMajor = i % 5 === 0;
    tick.className = 'clock-tick ' + (isMajor ? 'major' : 'minor');
    // position: center, then rotate
    const angle = (i / 60) * 360;
    const r = 108; // radius to tick (outer)
    const rad = (angle - 90) * Math.PI / 180;
    const tickLen = isMajor ? 10 : 6;
    // Use transform for rotation around center
    tick.style.cssText = `
      position: absolute;
      width: ${isMajor ? 2 : 1.5}px;
      height: ${tickLen}px;
      top: calc(50% - ${r}px);
      left: 50%;
      margin-left: ${isMajor ? -1 : -0.75}px;
      transform-origin: 50% ${r}px;
      transform: rotate(${angle}deg);
      background: ${isMajor ? 'var(--text3)' : 'var(--border2)'};
      border-radius: 2px;
    `;
    ticks.appendChild(tick);
  }
}
buildClockTicks();

// ── Clock Visualizer ─────────────────────────────────
const COLORS = [
  '#ff2d55','#ff6b35','#ff9100','#ffcc00',
  '#00d4aa','#00b4ff','#7c3aed','#ec4899',
  '#10b981','#f59e0b','#3b82f6','#8b5cf6',
  '#ef4444','#06b6d4','#84cc16','#f97316',
  '#14b8a6','#a855f7','#fb923c','#4ade80',
];

// Real human face image IDs from pravatar.cc (free avatar service)
// IDs 1-70 are real human photos (mix of men & women)
const AVATAR_IDS = [
  1,2,3,4,5,6,7,8,9,10,
  11,12,13,14,15,16,17,18,19,20,
  21,22,23,24,25,26,27,28,29,30,
  31,32,33,34,35,36,37,38,39,40,
  41,42,43,44,45,46,47,48,49,50,
  51,52,53,54,55,56,57,58,59,60,
  61,62,63,64,65,66,67,68,69,70,
];

// Preload a shuffled queue so images aren't repeated back-to-back
let avatarQueue = [];
function refillQueue() {
  avatarQueue = [...AVATAR_IDS].sort(() => Math.random() - 0.5);
}
refillQueue();

function nextAvatarId() {
  if (avatarQueue.length === 0) refillQueue();
  return avatarQueue.pop();
}

function randColor() { return COLORS[Math.floor(Math.random() * COLORS.length)]; }

const clockAvatars  = document.getElementById('clockAvatars');
const clockCenter   = document.getElementById('clockCenterNum');
const clockHandHour = document.getElementById('clockHandHour');
const clockHandMin  = document.getElementById('clockHandMinute');
const demoBarFill   = document.getElementById('demoBarFill');
const demoCountEl   = document.getElementById('demoCountEl');
const demoStatusEl  = document.getElementById('demoStatusText');
const demoActionLbl = document.getElementById('demoActionLabel');
const miniRate      = document.getElementById('miniRate');
const miniEta       = document.getElementById('miniEta');
const miniPct       = document.getElementById('miniPct');

const TOTAL    = 280;
const MAX_ARCS = 12; // max avatars visible on clock at once
let demoCount  = 0;
let demoRunning = false;
let demoTimer  = null;
let clockDegree = 0;       // current rotation of new avatar placement
let avatarDegList = [];    // track angle for each avatar slot
let rateBuffer = [];

// Place an avatar at a specific clock-face angle with real photo
function placeAvatarAtAngle(angle, color) {
  const radius = 88; // px from center
  const visualizer = document.getElementById('clockVisualizer');
  const size = visualizer ? visualizer.offsetWidth : 220;
  const cx = size / 2;
  const cy = size / 2;

  const rad = (angle - 90) * Math.PI / 180;
  const x = cx + radius * Math.cos(rad);
  const y = cy + radius * Math.sin(rad);

  const avatar = document.createElement('div');
  avatar.className = 'clock-avatar pop-in';
  avatar.style.cssText = `
    left: ${x}px;
    top: ${y}px;
    transform: translate(-50%, -50%);
    box-shadow: 0 2px 8px rgba(0,0,0,0.5), 0 0 0 2.5px ${color};
    background: ${color};
    overflow: hidden;
    padding: 0;
  `;

  const id = nextAvatarId();
  const img = document.createElement('img');
  img.src = `https://i.pravatar.cc/60?img=${id}`;
  img.alt = 'user';
  img.style.cssText = `
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    display: block;
  `;
  // Fallback to colored initial if image fails
  img.onerror = () => {
    img.remove();
    avatar.textContent = ['A','B','C','D','E','F','G','H','J','K','L','M','N','P','R','S','T','Z'][Math.floor(Math.random()*18)];
    avatar.style.fontSize = '10px';
    avatar.style.fontWeight = '700';
    avatar.style.color = '#fff';
    avatar.style.display = 'flex';
    avatar.style.alignItems = 'center';
    avatar.style.justifyContent = 'center';
  };
  avatar.appendChild(img);
  clockAvatars.appendChild(avatar);

  return avatar;
}

function updateClockHands(count) {
  const totalDeg = (count / TOTAL) * 360 * 2; // two full rotations for full progress
  const hourDeg  = (count / TOTAL) * 360;
  const minDeg   = (count / TOTAL) * 360 * 12;

  if (clockHandHour) clockHandHour.style.transform = `rotate(${hourDeg}deg)`;
  if (clockHandMin)  clockHandMin.style.transform  = `rotate(${minDeg}deg)`;
}

function runDemo() {
  if (demoRunning) return;
  demoRunning = true;
  demoCount   = 0;
  clockDegree = 0;
  rateBuffer  = [];
  clockAvatars.innerHTML = '';
  demoBarFill.style.width = '0%';
  demoCountEl.textContent = '0 / ' + TOTAL;
  if (clockCenter) clockCenter.textContent = '0';
  if (demoStatusEl) demoStatusEl.textContent = 'Running...';
  if (miniPct) miniPct.textContent = '0%';
  if (miniEta) miniEta.textContent = '--';
  if (miniRate) miniRate.textContent = '0';
  updateClockHands(0);

  const startTime = Date.now();

  function step() {
    if (demoCount >= TOTAL) {
      demoRunning = false;
      if (demoStatusEl) demoStatusEl.textContent = 'Complete ✓';
      if (demoActionLbl) demoActionLbl.textContent = 'Done!';
      setTimeout(resetDemo, 3500);
      return;
    }

    const batch = Math.floor(Math.random() * 3) + 1;
    const now = Date.now();
    rateBuffer.push({ count: batch, time: now });
    // Keep only last 2 seconds
    rateBuffer = rateBuffer.filter(r => now - r.time < 2000);
    const totalRecent = rateBuffer.reduce((s, r) => s + r.count, 0);
    const elapsed = (rateBuffer.length > 1)
      ? (rateBuffer[rateBuffer.length-1].time - rateBuffer[0].time) / 1000
      : 1;
    const rate = elapsed > 0 ? Math.round(totalRecent / elapsed) : 0;

    for (let i = 0; i < batch && demoCount < TOTAL; i++) {
      demoCount++;

      // Place avatar at next clock position (distributed evenly)
      const angle = clockDegree % 360;
      clockDegree += 30; // jump 30° each time (12 positions)

      const color    = randColor();

      // Remove oldest if too many
      const existing = clockAvatars.children;
      if (existing.length >= MAX_ARCS) {
        const oldest = existing[0];
        oldest.style.transition = 'opacity 0.3s, transform 0.3s';
        oldest.style.opacity = '0';
        oldest.style.transform = 'translate(-50%, -50%) scale(0)';
        setTimeout(() => oldest.remove(), 300);
      }

      placeAvatarAtAngle(angle, color);
    }

    const pct = Math.round((demoCount / TOTAL) * 100);
    demoBarFill.style.width = pct + '%';
    demoCountEl.textContent = demoCount + ' / ' + TOTAL;
    if (clockCenter) clockCenter.textContent = demoCount;

    // Update clock hands
    updateClockHands(demoCount);

    // Update mini stats
    if (miniPct) miniPct.textContent = pct + '%';
    if (miniRate) miniRate.textContent = rate;
    const remaining = TOTAL - demoCount;
    if (miniEta && rate > 0) miniEta.textContent = Math.round(remaining / rate);
    else if (miniEta) miniEta.textContent = '--';

    demoTimer = setTimeout(step, 90 + Math.random() * 90);
  }

  step();
}

function resetDemo() {
  clearTimeout(demoTimer);
  demoRunning = false;
  demoCount   = 0;
  clockDegree = 0;
  clockAvatars.innerHTML = '';
  demoBarFill.style.width = '0%';
  demoCountEl.textContent = '0 / ' + TOTAL;
  if (clockCenter) clockCenter.textContent = '0';
  if (demoStatusEl) demoStatusEl.textContent = 'Ready';
  if (demoActionLbl) demoActionLbl.textContent = 'Unfollowing...';
  if (miniPct) miniPct.textContent = '0%';
  if (miniEta) miniEta.textContent = '--';
  if (miniRate) miniRate.textContent = '0';
  updateClockHands(0);
  setTimeout(runDemo, 1000);
}

// Start demo when hero is in view
const heroObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    setTimeout(runDemo, 1000);
    heroObserver.disconnect();
  }
}, { threshold: 0.2 });

const heroDemo = document.getElementById('heroDemo');
if (heroDemo) heroObserver.observe(heroDemo);

// ── FAQ Accordion ────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Billing Toggle (decorative) ──────────────────────
document.getElementById('billingToggle')?.addEventListener('change', function () {
  // Could swap price text for annual variants here
});

// ── Smooth scroll ────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── Ripple on primary buttons ─────────────────────────
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;border-radius:50%;
      width:4px;height:4px;
      background:rgba(255,255,255,0.4);
      top:${e.clientY - rect.top}px;
      left:${e.clientX - rect.left}px;
      transform:scale(0);
      animation:ripple 0.6s ease-out forwards;
      pointer-events:none;z-index:10;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = `@keyframes ripple { to { transform: scale(80); opacity: 0; } }`;
document.head.appendChild(style);

// ── Card tilt effect ─────────────────────────────────
document.querySelectorAll('.feature-card, .pricing-card, .review-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `
      perspective(800px)
      rotateY(${x * 6}deg)
      rotateX(${-y * 6}deg)
      translateY(-4px)
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── Typing headline effect ────────────────────────────
const typedEl = document.querySelector('.typed-text');
if (typedEl) {
  const phrases = ['Following List', 'Ghost Followers', 'Dead Weight', 'Feed Instantly'];
  let pi = 0, ci = 0, deleting = false;
  function typeLoop() {
    const phrase = phrases[pi];
    if (!deleting) {
      typedEl.textContent = phrase.slice(0, ci + 1);
      ci++;
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(typeLoop, 2200);
        return;
      }
    } else {
      typedEl.textContent = phrase.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 55 : 95);
  }
  setTimeout(typeLoop, 2000);
}

// ── Resize: rebuild clock ticks ──────────────────────
window.addEventListener('resize', buildClockTicks, { passive: true });
