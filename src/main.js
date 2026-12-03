import '@fontsource-variable/plus-jakarta-sans';
import './styles.css';
import { CONFIG, SERVICES, CITIES, LIVE_AREAS } from './config.js';

document.documentElement.classList.add('js');

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const pkr = (n) => 'PKR ' + n.toLocaleString('en-PK');

/* ---------- Links from config (single source of truth) ---------- */
$$('[data-link]').forEach((a) => {
  const url = CONFIG.links[a.dataset.link];
  if (url) a.href = url;
});

const waLink = (text) =>
  CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}` : null;

$$('[data-wa]').forEach((a) => {
  const url = waLink(a.dataset.wa);
  if (url) {
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.hidden = false;
  } else {
    a.remove();
  }
});

/* ---------- Nav: scrolled state + mobile menu ---------- */
const nav = $('.nav');
const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 24);
  document.body.classList.toggle('show-mobilebar', window.scrollY > window.innerHeight * 0.8);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const toggle = $('.nav__toggle');
const menu = $('#mobile-menu');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.hidden = !open;
  nav.classList.toggle('is-open', open);
};
toggle.addEventListener('click', () => setMenu(menu.hidden));
$$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* ---------- Reveal on scroll ---------- */
const revealEls = $$('[data-reveal]');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  revealEls.forEach((el, i) => {
    el.style.setProperty('--d', `${(i % 3) * 70}ms`);
    io.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

/* ---------- Area datalist ---------- */
const areaList = $('#area-list');
Object.entries(LIVE_AREAS).forEach(([city, areas]) =>
  areas.forEach((a) => {
    const o = document.createElement('option');
    o.value = `${a}, ${CITIES[city].name}`;
    areaList.append(o);
  })
);

/* ---------- Booking sheet ---------- */
const dialog = $('#booking');
const svcWrap = $('#sheet-services');
const citySel = $('#sheet-city');
const areaInput = $('#sheet-area');
const summary = $('#sheet-summary');
const goBtn = $('#sheet-go');
const waBtn = $('#sheet-wa');

Object.entries(SERVICES).forEach(([key, s]) => {
  const label = document.createElement('label');
  label.className = 'svcpick';
  label.innerHTML = `<input type="radio" name="service" value="${key}"><span>${s.name}${
    s.from ? `<small>from ${pkr(s.from)}</small>` : '<small>quoted in app</small>'
  }</span>`;
  svcWrap.append(label);
});
Object.entries(CITIES).forEach(([key, c]) => {
  const o = document.createElement('option');
  o.value = key;
  o.textContent = c.live ? c.name : `${c.name} — ${c.wave.toLowerCase()}`;
  citySel.append(o);
});

const state = () => {
  const fd = new FormData($('#booking-form'));
  return {
    service: fd.get('service') || 'electrician',
    city: fd.get('city') || 'islamabad',
    area: (fd.get('area') || '').trim(),
    when: fd.get('when') || 'Today',
  };
};

const renderSummary = () => {
  const st = state();
  const s = SERVICES[st.service];
  const c = CITIES[st.city];
  const params = new URLSearchParams({ service: st.service, city: st.city, utm_source: 'landing', utm_medium: 'booking_sheet' });
  goBtn.href = `${CONFIG.links.book}?${params}`;

  if (c.live) {
    summary.className = 'sheet__summary';
    summary.innerHTML = `<div><b>${s.name}</b> in ${st.area ? st.area : c.name} · ${st.when}</div><div class="sheet__price">${
      s.from ? `Fixed rate from <b>${pkr(s.from)}</b>` : 'Rate confirmed in the app before booking'
    }${s.time ? ` · ${s.time}` : ''}</div>`;
    goBtn.firstChild.textContent = 'Continue booking ';
  } else {
    summary.className = 'sheet__summary sheet__summary--soon';
    summary.innerHTML = `<div><b>${c.name}</b> is ${c.wave.toLowerCase()}.</div><div class="sheet__price">Register now and you'll be among the first to book when we go live.</div>`;
    goBtn.firstChild.textContent = `Get early access in ${c.name} `;
  }

  const msg = `Assalam o Alaikum! I'd like to book: ${s.name}\nCity: ${c.name}${st.area ? `\nArea: ${st.area}` : ''}\nWhen: ${st.when}`;
  const wa = waLink(msg);
  waBtn.hidden = !wa;
  if (wa) waBtn.href = wa;
};

const openBooking = ({ service, city } = {}) => {
  const form = $('#booking-form');
  const svcInput = $(`input[name="service"][value="${service || 'electrician'}"]`, form);
  if (svcInput) svcInput.checked = true;
  if (city && CITIES[city]) citySel.value = city;
  renderSummary();
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => (svcInput || $('input', form)).focus({ preventScroll: true }));
  } else {
    window.open(goBtn.href, '_blank', 'noopener');
  }
};

$('#booking-form').addEventListener('input', renderSummary);
$('#booking-form').addEventListener('change', renderSummary);
dialog.addEventListener('close', () => document.body.classList.remove('no-scroll'));
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
areaInput.addEventListener('change', () => {
  const m = areaInput.value.match(/,\s*(Islamabad|Rawalpindi)$/i);
  if (m) citySel.value = m[1].toLowerCase();
  renderSummary();
});

$$('[data-book]').forEach((el) =>
  el.addEventListener('click', (e) => {
    e.preventDefault();
    openBooking({ service: el.dataset.book || undefined });
  })
);

$('#quickbook').addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  openBooking({ service: fd.get('service'), city: fd.get('city') });
});

/* ---------- Sector checker ---------- */
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
$('#sector-check').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const raw = form.area.value.split(',')[0].trim();
  const out = $('.tool__result', form);
  const q = norm(raw);
  // Islamabad sectors: "G-13/2", "g13", "G 13" all resolve to "g13"
  const sm = raw.match(/^\s*([efghi])\s*-?\s*(\d{1,2})(?!\d)/i);
  const qSector = sm ? (sm[1] + sm[2]).toLowerCase() : null;
  let hit = null;
  for (const [city, areas] of Object.entries(LIVE_AREAS)) {
    for (const a of areas) {
      const n = norm(a);
      const sector = /^[efghi]\d/.test(n);
      if (sector ? qSector === n : !qSector && (q.includes(n) || (q.length > 3 && n.includes(q)))) {
        hit = { city, area: a };
        break;
      }
    }
    if (hit) break;
  }
  if (!raw) return;
  if (hit) {
    out.className = 'tool__result is-yes';
    out.innerHTML = `Yes — verified ustaads are active in <b>${hit.area}, ${CITIES[hit.city].name}</b>. <button type="button" class="linkbtn" data-open-city="${hit.city}">Book now →</button>`;
  } else {
    out.className = 'tool__result is-no';
    out.innerHTML = `We're not in <b>${raw}</b> yet, but we're expanding sector by sector. <button type="button" class="linkbtn" data-open-city="islamabad">Register for an alert →</button>`;
  }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open-city]');
  if (b) openBooking({ city: b.dataset.openCity });
});

/* ---------- Notify me ---------- */
$('#notify').addEventListener('submit', (e) => {
  e.preventDefault();
  const city = e.currentTarget.city.value;
  const name = city === 'other' ? 'your city' : CITIES[city].name;
  const out = $('.tool__result', e.currentTarget);
  const params = new URLSearchParams({ city, intent: 'launch_alert', utm_source: 'landing', utm_medium: 'notify' });
  const wa = waLink(`Assalam o Alaikum! Please notify me when KarobarLink launches in ${name}.`);
  const url = wa || `${CONFIG.links.book}?${params}`;
  out.innerHTML = `Great — register free and we'll notify you the day we launch in <b>${name}</b>. <a class="linkbtn" href="${url}" target="_blank" rel="noopener">Continue →</a>`;
  window.open(url, '_blank', 'noopener');
});

/* ---------- FAQ tabs ---------- */
const tabs = $$('.faq__tabs [role="tab"]');
const selectTab = (name, focus = false) => {
  tabs.forEach((t) => {
    const on = t.dataset.tab === name;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    $('#' + t.getAttribute('aria-controls')).hidden = !on;
    if (on && focus) t.focus();
  });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t.dataset.tab));
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next.dataset.tab, true);
  });
});
$$('[data-faq-tab]').forEach((a) => a.addEventListener('click', () => selectTab(a.dataset.faqTab)));

// Only one answer open at a time per panel
$$('.faq__panel').forEach((panel) => {
  $$('details', panel).forEach((d) =>
    d.addEventListener('toggle', () => {
      if (d.open) $$('details', panel).forEach((o) => o !== d && (o.open = false));
    })
  );
});

/* ---------- Footer year ---------- */
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
