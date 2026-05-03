/* ============================================
   SURVIVALCRAFT WIKI — script.js
   ============================================ */

// ============================================================
//  ROTATING QUICK TIPS (homepage strip)
// ============================================================
const quickTips = [
  "Always carry a water bucket — it saves you from fall damage, lava, and fires.",
  "Set your spawn point with a bed before you do anything else on Day 1.",
  "Place torches on the RIGHT wall going into a mine — left means you're heading out.",
  "Cobblestone resists creeper explosions far better than wood or dirt.",
  "Crouch (hold Shift) near ledges to avoid accidentally walking off.",
  "An infinite water source only takes a 2×2 hole and 2 buckets of water.",
  "Milk from a cow bucket removes all negative status effects instantly.",
  "Never mine straight down — you could fall into lava or a deadly cave.",
  "Light level 0 = mob spawns. Check every corner of your base at night.",
  "Use item frames on chests to label what's inside. Saves hours of searching.",
  "A tamed cat inside your base will scare away creepers automatically.",
  "Keep your coordinates (F3 in Java) written down so you can always find your base.",
  "Eat before a fight — regeneration stops below 9 hunger points.",
  "Strip mine at Y=-54 for the best diamond yield in Java 1.18+.",
  "Leave a 10-block buffer around your first room — you'll need expansion space later.",
  "Breed animals in a pen before you start eating them to keep a sustainable supply.",
  "Name your most important tools with a name tag — named items don't despawn.",
  "Use your leftover wooden tools as furnace fuel instead of wasting coal.",
  "Sleep every 1–2 nights to prevent phantom spawns above your base.",
  "Build your farm on Day 2 — don't wait until you run out of food.",
];

let tipIndex = 0;

function rotateTip() {
  tipIndex = (tipIndex + 1) % quickTips.length;
  const el = document.getElementById('stripTip');
  if (!el) return;
  el.style.opacity = '0';
  setTimeout(() => {
    el.textContent = quickTips[tipIndex];
    el.style.opacity = '1';
  }, 200);
}

function initTipStrip() {
  const el = document.getElementById('stripTip');
  if (!el) return;
  el.style.transition = 'opacity 0.2s';
  el.textContent = quickTips[Math.floor(Math.random() * quickTips.length)];
  // Auto-rotate every 6 seconds
  setInterval(rotateTip, 6000);
}

// ============================================================
//  MOBILE NAV TOGGLE
// ============================================================
function toggleNav() {
  const links = document.querySelector('.nav-links');
  if (links) links.classList.toggle('open');
}

// Close nav when a link is clicked on mobile
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-links')?.classList.remove('open');
    });
  });
});

// ============================================================
//  SMOOTH ANCHOR SCROLLING WITH OFFSET
// ============================================================
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href*="#"]');
  if (!link) return;
  const href = link.getAttribute('href');
  // Only handle same-page anchors (no filename before #)
  const hashIndex = href.indexOf('#');
  if (hashIndex === -1) return;
  const file = href.slice(0, hashIndex);
  // If pointing to another page, let normal navigation happen
  if (file && file !== window.location.pathname.split('/').pop()) return;
  const id = href.slice(hashIndex + 1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  const offset = 80; // navbar height
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
});

// ============================================================
//  ANIMATE RATING BARS ON SCROLL
// ============================================================
function animateBars() {
  const bars = document.querySelectorAll('.bbar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // bars use inline width already set — just trigger a reflow
        entry.target.style.width = entry.target.style.width;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  bars.forEach(bar => observer.observe(bar));
}

// ============================================================
//  GUIDE ARTICLE — ACTIVE NAV HIGHLIGHT ON SCROLL
// ============================================================
function initScrollSpy() {
  const pills = document.querySelectorAll('.gnav-pill');
  if (!pills.length) return;

  const sections = [];
  pills.forEach(p => {
    const href = p.getAttribute('href');
    const id = href?.split('#')[1];
    if (id) {
      const el = document.getElementById(id);
      if (el) sections.push({ el, pill: p });
    }
  });

  if (!sections.length) return;

  const onScroll = () => {
    const offset = 120;
    let current = sections[0];
    sections.forEach(s => {
      if (s.el.getBoundingClientRect().top < offset) current = s;
    });
    pills.forEach(p => p.classList.remove('active'));
    if (current) current.pill.classList.add('active');
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

// ============================================================
//  BACK TO TOP ON LONG PAGES
// ============================================================
function initBackToTop() {
  const btn = document.createElement('button');
  btn.textContent = '↑';
  btn.title = 'Back to top';
  btn.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem;
    width: 42px; height: 42px; border-radius: 8px;
    background: rgba(76,175,80,0.15); border: 1px solid rgba(76,175,80,0.3);
    color: #76FF7A; font-weight: 900; font-size: 1.1rem;
    cursor: pointer; opacity: 0; transition: opacity .3s;
    z-index: 80; display: flex; align-items: center; justify-content: center;
  `;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 500 ? '1' : '0';
    btn.style.pointerEvents = window.scrollY > 500 ? 'auto' : 'none';
  }, { passive: true });
}

// ============================================================
//  GNAV PILL ACTIVE STATE
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // mark active gnav pill based on hash
  const hash = window.location.hash;
  if (hash) {
    document.querySelectorAll('.gnav-pill').forEach(p => {
      if (p.getAttribute('href')?.endsWith(hash)) p.classList.add('active');
    });
  }
});

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initTipStrip();
  animateBars();
  initScrollSpy();
  initBackToTop();
});
