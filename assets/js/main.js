/* LANG TOGGLE */
(function () {
  const ATTRS = ['placeholder', 'title', 'content', 'alt', 'aria-label'];
  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[lang="fr"],[lang="en"]').forEach(el => {
      el.hidden = el.getAttribute('lang') !== lang;
    });
    ATTRS.forEach(attr => {
      document.querySelectorAll('[data-en-' + attr + ']').forEach(el => {
        if (el.dataset.frFallback === undefined) el.dataset.frFallback = el.getAttribute(attr) || '';
        el.setAttribute(attr, lang === 'en' ? el.getAttribute('data-en-' + attr) : el.dataset.frFallback);
      });
    });
    const titleEl = document.querySelector('title[data-en]');
    if (titleEl) document.title = lang === 'en' ? titleEl.dataset.en : titleEl.dataset.fr;
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
      const fr = btn.querySelector('.flag-fr'), en = btn.querySelector('.flag-en');
      if (fr) fr.hidden = lang !== 'en';
      if (en) en.hidden = lang !== 'fr';
    });
    if (typeof window.onLangChange === 'function') window.onLangChange(lang);
    localStorage.setItem('lc-lang', lang);
  }
  window.applyLang = applyLang;
  document.addEventListener('click', e => {
    const btn = e.target.closest('.lang-toggle');
    if (!btn) return;
    applyLang(document.documentElement.lang === 'fr' ? 'en' : 'fr');
  });
})();

/* CURSOR */
if (!window.matchMedia('(pointer:coarse)').matches) {
  const cd = document.getElementById('cd'), cr = document.getElementById('cr');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cd.style.left = mx + 'px'; cd.style.top = my + 'px';
  });
  (function loop() {
    rx += (mx - rx) * .11; ry += (my - ry) * .11;
    cr.style.left = rx + 'px'; cr.style.top = ry + 'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a,button,.tag,.o-cta,.mag').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('ch'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('ch'));
  });
}

/* PROGRESS BAR */
const prog = document.getElementById('prog');
window.addEventListener('scroll', () => {
  const max = document.body.scrollHeight - innerHeight;
  if (max > 0) prog.style.width = (scrollY / max * 100) + '%';
}, { passive: true });

/* LOADER */
window.addEventListener('load', () => {
  setTimeout(() => { document.getElementById('ll1').classList.add('up'); }, 80);
  setTimeout(() => { document.getElementById('ll2').classList.add('up'); }, 240);
  setTimeout(() => { document.getElementById('loader').classList.add('out'); }, 1600);
  setTimeout(() => { document.getElementById('hw1').classList.add('up'); }, 1800);
  setTimeout(() => { document.getElementById('hw2').classList.add('up'); }, 1960);
  setTimeout(() => { document.getElementById('ht').classList.add('in'); }, 2200);
  setTimeout(() => { document.getElementById('ha').classList.add('in'); }, 2340);
  document.getElementById('acro').querySelectorAll('.ac').forEach((el, i) => {
    el.style.cssText = 'opacity:0;transform:translateY(12px);transition:opacity .5s,transform .5s;';
    setTimeout(() => { el.style.opacity = 1; el.style.transform = 'none'; }, 2400 + i * 70);
  });
});

/* NAV scroll + transition */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('sc', scrollY > 40), { passive: true });
const tov = document.getElementById('tov');
document.querySelectorAll('.nav-a').forEach(a => {
  a.addEventListener('click', () => {
    tov.classList.add('flash');
    setTimeout(() => tov.classList.remove('flash'), 350);
  });
});

/* MARQUEE */
const marqueeWords = {
  fr: ['Conseil', 'Analyse', 'Rentabilité', 'Tactique', 'Expertise', 'Menu Engineering', 'CMV & Marges', 'Ticket Moyen', 'Rentabilité CHR', '10 jours'],
  en: ['Consulting', 'Analysis', 'Profitability', 'Tactics', 'Expertise', 'Menu Engineering', 'COGS & Margins', 'Average Check', 'Hospitality Profitability', '10 days']
};
const mq = document.getElementById('mq');
function renderMarquee(lang) {
  if (!mq) return;
  const mhtml = marqueeWords[lang].map(w => `<span class="mi">${w}</span>`).join('');
  mq.innerHTML = mhtml.repeat(4);
}
renderMarquee(document.documentElement.lang === 'en' ? 'en' : 'fr');

/* SCROLL SCRUB */
const scrubEl = document.getElementById('scrub');
function getScrubWords() {
  return document.querySelectorAll('#scrubText [lang]:not([hidden]) .sw');
}
window.addEventListener('scroll', () => {
  if (!scrubEl) return;
  const scrubWords = getScrubWords();
  const r = scrubEl.getBoundingClientRect();
  const total = scrubEl.offsetHeight - innerHeight;
  const p = Math.max(0, Math.min(1, -r.top / total));
  const lit = Math.floor(p * (scrubWords.length + 1));
  scrubWords.forEach((w, i) => {
    w.classList.toggle('lit', i < lit);
    if (i === scrubWords.length - 1 && i < lit) w.classList.add('gold');
    else w.classList.remove('gold');
  });
}, { passive: true });

/* CLIP REVEALS + FADE UPS */
const fus = document.querySelectorAll('.fu');
const rObs = new IntersectionObserver(e => e.forEach(x => {
  if (x.isIntersecting) {
    x.target.querySelectorAll('.cr-in').forEach(el => el.classList.add('up'));
    rObs.unobserve(x.target);
  }
}), { threshold: .15 });
document.querySelectorAll('.cr-wrap').forEach(el => rObs.observe(el));
const fObs = new IntersectionObserver(e => e.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('in'); fObs.unobserve(x.target); }
}), { threshold: .12 });
fus.forEach(el => fObs.observe(el));

/* COUNTERS */
const ctObs = new IntersectionObserver(e => e.forEach(x => {
  if (!x.isIntersecting || !x.target.dataset.t) return;
  const el = x.target, t = +el.dataset.t, s = performance.now(), d = 1400;
  (function tick(n) {
    const p = Math.min((n - s) / d, 1), v = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(v * t);
    if (p < 1) requestAnimationFrame(tick); else el.textContent = t;
  })(s);
  ctObs.unobserve(el);
}), { threshold: .5 });
document.querySelectorAll('.counter[data-t]').forEach(el => ctObs.observe(el));

/* MENU MATRIX DOTS */
const mxObs = new IntersectionObserver(e => e.forEach(x => {
  if (!x.isIntersecting) return;
  [['md-star', 5, 's'], ['md-eni', 3, 'e'], ['md-cow', 4, 'c'], ['md-dead', 2, 'd']].forEach(([id, n, t]) => {
    const c = document.getElementById(id);
    if (!c) return;
    c.innerHTML = Array(8).fill(0).map(() => `<div class="mx-dot"></div>`).join('');
    c.querySelectorAll('.mx-dot').forEach((d, i) => {
      setTimeout(() => {
        d.classList.add('lit');
        if (t === 's') d.classList.add('s');
        if (t === 'd') d.classList.add('d');
      }, i * 60);
    });
    setTimeout(() => {
      c.querySelectorAll('.mx-dot').forEach((d, i) => { if (i >= n) { d.classList.remove('lit', 's', 'd'); } });
    }, 600);
  });
  mxObs.unobserve(x.target);
}), { threshold: .3 });
const mxGrid = document.getElementById('mxGrid');
if (mxGrid) mxObs.observe(mxGrid);

/* OFFRES SLIDE IN */
const offresObs = new IntersectionObserver(e => e.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('vis'); }
}), { threshold: .1 });
document.querySelectorAll('.offre').forEach(el => offresObs.observe(el));

/* PROCESS TIMELINE */
const procObs = new IntersectionObserver(e => e.forEach(x => {
  if (!x.isIntersecting) return;
  const line = document.getElementById('procLine');
  if (line) { setTimeout(() => { line.style.width = 'calc(100% - 64px)'; }, 200); }
  procObs.unobserve(x.target);
}), { threshold: .3 });
const pw = document.getElementById('procWrap');
if (pw) procObs.observe(pw);

/* ACTIVE NAV */
const navLinks = document.querySelectorAll('.nlinks a[href^="#"], .mobile-menu a[href^="#"]');
const sections = [...new Set([...navLinks].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean))];
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 80) cur = s.id; });
  navLinks.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
}, { passive: true });

/* HAMBURGER */
const hamburger = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    mobileMenu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
}

/* MAGNETIC */
document.querySelectorAll('.mag').forEach(b => {
  b.addEventListener('mousemove', e => {
    const r = b.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * .22;
    const y = (e.clientY - r.top - r.height / 2) * .22;
    b.style.transform = `translate(${x}px,${y}px)`;
  });
  b.addEventListener('mouseleave', () => { b.style.transform = ''; });
});

/* LANG TOGGLE — initial render (after marquee/scrub are defined above) */
window.onLangChange = lang => renderMarquee(lang);
window.applyLang(localStorage.getItem('lc-lang') === 'en' ? 'en' : 'fr');
