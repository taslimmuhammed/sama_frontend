/* ==========================================================================
   Sema Better Life — interactions
   Everything runs in the browser; nothing is stored or sent anywhere except
   when the visitor taps a WhatsApp / email / phone link themselves.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Clinic settings (edit here) ---------- */
  const CONFIG = {
    clinic: 'Sema Better Life',
    whatsapp: '919746639774', // country code + number, digits only
    email: 'Samalifecounselingservices@gmail.com',
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';
  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (subject, body) =>
    `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const store = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
  };
  const icon = (id, cls = '') => `<svg class="icon ${cls}"><use href="#${id}"/></svg>`;

  const DOMAINS = {
    mental: { label: 'Mental Health & Counselling', short: 'Mental Health', icon: 'i-chat', a1: '#1B5A54', a2: '#6FAE9E' },
    child: { label: 'Child Development & Learning Support', short: 'Child Development', icon: 'i-sprout', a1: '#C9821C', a2: '#F2C76B' },
    corporate: { label: 'Corporate Wellness', short: 'Corporate Wellness', icon: 'i-briefcase', a1: '#36578A', a2: '#93AED6' },
    parenting: { label: 'Parenting & Educational Programmes', short: 'Parenting & Education', icon: 'i-users', a1: '#C9573E', a2: '#F2A98F' },
    academy: { label: 'Better Life Academy', short: 'Academy', icon: 'i-cap', a1: '#6A4D9C', a2: '#B9A6DD' },
  };

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* ---------- WhatsApp links with pre-written messages ---------- */
  const WA_TEXT = {
    general: `Hello ${CONFIG.clinic}, I found your website and would like to know more about your services.`,
    learning: `Hello ${CONFIG.clinic}, I'd like to know more about the Learning Support Hub for my child. Could you please share the details?`,
    corporate: `Hello ${CONFIG.clinic}, I'm reaching out on behalf of my organisation. We're interested in your Corporate Wellness programmes and would like to discuss a proposal.`,
    academy: `Hello ${CONFIG.clinic}, I'm interested in the Better Life Academy. Could you share details of upcoming courses and programmes?`,
    question: `Hello ${CONFIG.clinic}, I have a few questions before booking a session.`,
  };

  function wireWhatsApp(root = document) {
    $$('[data-wa]', root).forEach((a) => {
      const key = a.dataset.wa;
      let text = WA_TEXT[key] || WA_TEXT.general;
      if (key === 'course') {
        text = `Hello ${CONFIG.clinic}, I'm interested in the "${a.dataset.course}" programme at the Better Life Academy. Could you share details of upcoming batches, duration and fees?`;
      } else if (key === 'service') {
        const d = DOMAINS[a.dataset.domain];
        text = `Hello ${CONFIG.clinic}, I'd like to know more about your ${d ? d.label : ''} services.`;
      } else if (key === 'doctor') {
        text = `Hello ${CONFIG.clinic}, I'd like to book a session with ${a.dataset.doctor}. Could you share the available slots?`;
      } else if (key === 'custom' && a.dataset.text) {
        text = a.dataset.text;
      }
      a.href = waLink(text);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  wireWhatsApp();

  /* ---------- Intro (first visit per session) ---------- */
  const intro = $('.intro');
  if (intro) {
    if (document.documentElement.classList.contains('show-intro')) {
      setTimeout(() => intro.remove(), 2400);
    } else {
      intro.remove();
    }
  }

  /* ---------- Header, progress bar, back-to-top ---------- */
  const header = $('#header');
  const progressBar = $('#progressBar');
  const toTop = $('#toTop');
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    toTop.classList.toggle('is-visible', y > window.innerHeight * 1.2);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: scrollBehavior }));

  /* ---------- Mobile menu ---------- */
  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.inert = !open;
  }
  mobileMenu.inert = true;
  navToggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  mobileMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); navToggle.focus(); }
  });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Active nav link ---------- */
  const navLinks = $$('.nav__links > a, .nav__trigger');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => sectionObserver.observe(s));
  }

  /* ---------- Scroll reveal + counters ---------- */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const pad = parseInt(el.dataset.pad, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const fmt = (v) => String(v).padStart(pad, '0') + suffix;
    if (reduceMotion) { el.textContent = fmt(target); return; }
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }

  const DOCS = Array.isArray(window.SBL_DOCTORS) ? window.SBL_DOCTORS : [];
  const statDocs = $('#statDocs');
  if (statDocs && DOCS.length) { statDocs.dataset.count = DOCS.length; statDocs.textContent = `${DOCS.length}+`; }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add('is-in');
        $$('[data-count]', el).forEach(animateCount);
        revealObserver.unobserve(el);
        const delay = parseFloat(getComputedStyle(el).transitionDelay) || 0;
        setTimeout(() => el.removeAttribute('data-reveal'), 1100 + delay * 1000);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('[data-reveal]').forEach((el) => revealObserver.observe(el));
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- "How are you feeling?" check-in ---------- */
  const MOODS = {
    anxious: {
      service: 'mental',
      title: 'Anxiety can feel loud. It can also get quieter.',
      text: "Racing thoughts, worry that won't switch off, a restless body. You don't have to manage it alone. Our counsellors teach practical, evidence-based tools to calm the mind and help you feel in control again.",
      wa: `Hello ${CONFIG.clinic}, I've been feeling anxious lately and would like to talk to someone.`,
    },
    low: {
      service: 'mental',
      title: "Feeling low isn't a weakness.",
      text: 'When energy, motivation or joy fade, talking with a professional can help you understand why, and slowly find your way back. Small steps count.',
      wa: `Hello ${CONFIG.clinic}, I've been feeling low for a while and I think I'd like to speak with a counsellor.`,
    },
    work: {
      service: 'mental',
      title: 'Work stress deserves real attention.',
      text: 'Pressure, long hours and burnout affect your sleep, health and relationships. We offer stress-management counselling for individuals, and wellbeing programmes for whole teams.',
      wa: `Hello ${CONFIG.clinic}, work stress has been affecting me and I'd like some support.`,
    },
    relationship: {
      service: 'mental',
      title: 'Relationships are worth the work.',
      text: "Constant arguments, growing distance or a big life change: couples and family counselling offers a neutral space to listen, be heard and reconnect.",
      wa: `Hello ${CONFIG.clinic}, I'd like to know more about couples or family counselling.`,
    },
    child: {
      service: 'child',
      title: "You know your child best. We're here to help.",
      text: "If you've noticed differences in learning, behaviour, speech or development, early support makes a real difference. Our child development team and Learning Support Hub can guide you.",
      wa: `Hello ${CONFIG.clinic}, I have some concerns about my child's development or learning and would like guidance.`,
    },
    teen: {
      service: 'parenting',
      title: 'Parenting a teenager is a journey.',
      text: 'Moods, screens, exams, independence. Adolescence brings new challenges for the whole family. Our parenting and adolescent programmes help you stay connected.',
      wa: `Hello ${CONFIG.clinic}, I'd like some guidance on parenting my teenager.`,
    },
    grow: {
      service: 'academy',
      title: 'Curiosity is a great place to start.',
      text: 'Whether you want to understand yourself better, build counselling skills or grow professionally, the Better Life Academy has a learning path for you.',
      wa: `Hello ${CONFIG.clinic}, I'm interested in learning with the Better Life Academy. What courses are coming up?`,
    },
    unsure: {
      service: 'mental',
      title: "You don't need the right words yet.",
      text: "Sometimes it's just a feeling that something isn't right, and that's reason enough to reach out. A first conversation helps us understand and guide you, with no pressure.",
      wa: `Hello ${CONFIG.clinic}, I'm not sure what kind of support I need, but I'd like to talk to someone.`,
    },
  };
  const moodButtons = $$('.mood');
  const feelOut = $('#feelResponse');
  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = MOODS[btn.dataset.mood];
      if (!m) return;
      const d = DOMAINS[m.service];
      moodButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      feelOut.dataset.tone = m.service;
      feelOut.innerHTML = `
        <div class="feel-card">
          <p class="feel-card__kicker">${icon('i-sparkle')} A gentle suggestion</p>
          <h3>${esc(m.title)}</h3>
          <p>${esc(m.text)}</p>
          <div class="feel-card__suggest">
            <span class="ic">${icon(d.icon)}</span>
            <span><small>Suggested support</small><strong>${esc(d.label)}</strong></span>
            <a class="feel-card__more" href="#service-${m.service}">See service ${icon('i-arrow')}</a>
          </div>
          <div class="feel-card__actions">
            <a class="btn btn--primary" href="#book" data-book-service="${m.service}">Book a session ${icon('i-arrow', 'icon--arrow')}</a>
            <a class="btn btn--wa" href="${waLink(m.wa)}" target="_blank" rel="noopener">${icon('i-wa')} Message us</a>
          </div>
        </div>`;
      if (window.innerWidth < 980) {
        const top = feelOut.getBoundingClientRect().top;
        if (top > window.innerHeight * 0.7) feelOut.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
      }
    });
  });

  /* ---------- Services dropdown (header) ---------- */
  const navItem = $('.nav__item');
  if (navItem) {
    const mega = $('.mega', navItem);
    // Close the dropdown after a choice, until the pointer leaves it
    mega.addEventListener('click', (e) => {
      if (!e.target.closest('a')) return;
      mega.classList.add('is-closed');
      if (document.activeElement) document.activeElement.blur();
    });
    navItem.addEventListener('mouseleave', () => mega.classList.remove('is-closed'));
    navItem.addEventListener('focusin', () => mega.classList.remove('is-closed'));
    navItem.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { mega.classList.add('is-closed'); $('.nav__trigger', navItem).focus(); }
    });
  }

  /* ---------- Specialists directory ---------- */
  const docGrid = $('#docGrid');
  const docMore = $('#docMore');
  const docCount = $('#docCount');
  const docEmpty = $('#docEmpty');
  const docSearch = $('#docSearch');
  const docFilters = $('#docFilters');
  const INITIAL_DOCS = 8;
  const docState = { filter: 'all', q: '', expanded: false };

  const initials = (name) =>
    name.replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/i, '').split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  function avatarHTML(d) {
    const dom = DOMAINS[d.domains[0]] || DOMAINS.mental;
    const inner = d.photo ? `<img src="${esc(d.photo)}" alt="" loading="lazy">` : `<span>${esc(initials(d.name))}</span>`;
    return `<div class="avatar" style="--a1:${dom.a1};--a2:${dom.a2}" aria-hidden="true">${inner}</div>`;
  }

  function cardHTML(d, i, isStatic) {
    return `
      <article class="doc-card${isStatic ? ' is-static' : ''}" data-tone="${esc(d.domains[0])}" style="--i:${i}">
        <div class="doc-card__top">${avatarHTML(d)}<span class="exp-badge">${esc(d.exp)}+ yrs</span></div>
        <h3>${esc(d.name)}</h3>
        <p class="doc-card__role">${esc(d.role)}</p>
        <p class="doc-card__qual">${esc(d.qual)}</p>
        <ul class="tags" aria-label="Focus areas">${d.focus.slice(0, 3).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <div class="doc-card__meta">
          <span>${icon('i-globe')}${esc(d.langs.join(', '))}</span>
          <span>${icon('i-video')}${esc(d.modes.join(' · '))}</span>
        </div>
        <div class="doc-card__actions">
          <button type="button" class="btn btn--primary btn--sm" data-book-doc="${esc(d.id)}" aria-label="Book with ${esc(d.name)}">Book</button>
          <button type="button" class="btn btn--ghost btn--sm" data-profile="${esc(d.id)}" aria-label="View profile of ${esc(d.name)}">Profile</button>
        </div>
      </article>`;
  }

  function filteredDocs() {
    const q = docState.q.trim().toLowerCase();
    return DOCS.filter((d) => {
      if (docState.filter !== 'all' && !d.domains.includes(docState.filter)) return false;
      if (!q) return true;
      const hay = [d.name, d.role, d.qual, ...d.focus, ...d.langs, ...d.domains.map((k) => DOMAINS[k] ? DOMAINS[k].label : '')].join(' ').toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
  }

  function renderDocs({ keep = 0 } = {}) {
    if (!docGrid) return;
    const list = filteredDocs();
    const limited = docState.filter === 'all' && !docState.q && !docState.expanded;
    const shown = limited ? list.slice(0, INITIAL_DOCS) : list;
    docGrid.innerHTML = shown.map((d, i) => cardHTML(d, Math.max(0, i - keep), i < keep)).join('');
    docEmpty.hidden = list.length > 0;
    docMore.hidden = !(limited && list.length > INITIAL_DOCS);
    docMore.textContent = `Show all ${list.length} specialists`;
    docCount.textContent = list.length
      ? `Showing ${shown.length} of ${list.length} specialist${list.length === 1 ? '' : 's'}`
      : '';
  }

  function renderFilters() {
    const count = (k) => (k === 'all' ? DOCS.length : DOCS.filter((d) => d.domains.includes(k)).length);
    const items = [['all', 'All']].concat(Object.keys(DOMAINS).map((k) => [k, DOMAINS[k].short]));
    docFilters.innerHTML = items
      .filter(([k]) => count(k) > 0)
      .map(([k, label]) => `<button type="button" class="chip" data-filter="${k}" aria-pressed="${k === docState.filter}">${esc(label)} <span class="count">${count(k)}</span></button>`)
      .join('');
  }

  if (docGrid) {
    renderFilters();
    renderDocs();
    docFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-filter]');
      if (!chip) return;
      docState.filter = chip.dataset.filter;
      $$('.chip', docFilters).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      renderDocs();
    });
    let searchTimer;
    docSearch.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { docState.q = docSearch.value; renderDocs(); }, 140);
    });
    docMore.addEventListener('click', () => {
      docState.expanded = true;
      renderDocs({ keep: INITIAL_DOCS });
      const next = docGrid.children[INITIAL_DOCS];
      if (next) next.querySelector('button').focus({ preventScroll: true });
    });
  }

  /* ---------- Specialist profile modal ---------- */
  const modal = $('#docModal');
  const modalBody = $('#docModalBody');
  function openProfile(id) {
    const d = DOCS.find((x) => x.id === id);
    if (!d || !modal) return;
    modal.dataset.tone = d.domains[0];
    modalBody.innerHTML = `
      <div class="modal__hero">
        ${avatarHTML(d)}
        <div>
          <h3 id="docModalName">${esc(d.name)}</h3>
          <p class="modal__role">${esc(d.role)}</p>
          <p class="modal__qual">${esc(d.qual)}</p>
        </div>
      </div>
      <div class="modal__content">
        <p>${esc(d.bio)}</p>
        <div class="modal__facts">
          <div class="fact"><small>Experience</small><strong>${esc(d.exp)}+ years</strong></div>
          <div class="fact"><small>Languages</small><strong>${esc(d.langs.join(', '))}</strong></div>
          <div class="fact"><small>Sessions</small><strong>${esc(d.modes.join(', '))}</strong></div>
        </div>
        <p class="modal__label">Areas of focus</p>
        <ul class="tags">${d.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <p class="modal__label">Service domains</p>
        <ul class="tags">${d.domains.map((k) => `<li>${esc(DOMAINS[k] ? DOMAINS[k].label : k)}</li>`).join('')}</ul>
        <div class="modal__actions">
          <button type="button" class="btn btn--primary" data-book-doc="${esc(d.id)}">Book with ${esc(d.name.split(' ').slice(0, 2).join(' '))} ${icon('i-arrow', 'icon--arrow')}</button>
          <a class="btn btn--wa" data-wa="doctor" data-doctor="${esc(d.name)}" href="#">${icon('i-wa')} Ask on WhatsApp</a>
        </div>
      </div>`;
    wireWhatsApp(modalBody);
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
  }
  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close]')) closeModal();
    });
  }

  /* ---------- Booking wizard ---------- */
  const form = $('#bookingForm');
  const steps = $$('[data-step]', form);
  const stepItems = $$('.booking__steps li', form);
  const bar = $('.booking__bar span', form);
  const btnPrev = $('[data-prev]', form);
  const btnNext = $('[data-next]', form);
  const nav = $('.booking__nav', form);
  const docSelect = $('#bkDoctor');
  const dateInput = $('#bkDate');
  const F = (name) => form.elements.namedItem(name);
  let current = 1;

  const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = new Date();
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  dateInput.min = isoDate(today);
  dateInput.max = isoDate(maxDate);

  const fmtDate = (v) => {
    if (!v) return '';
    const d = new Date(`${v}T00:00:00`);
    return isNaN(d) ? v : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  };

  function selectedDomain() {
    const r = $('input[name="service"]:checked', form);
    return r ? r.dataset.domain : '';
  }

  function populateDoctors(domain) {
    const prev = docSelect.value;
    const opt = (d) => `<option value="${esc(d.id)}">${esc(d.name)} · ${esc(d.role)}</option>`;
    const rec = domain ? DOCS.filter((d) => d.domains.includes(domain)) : [];
    const others = DOCS.filter((d) => !rec.includes(d));
    let html = '<option value="">No preference, please match me</option>';
    if (rec.length) {
      html += `<optgroup label="Recommended for ${esc(DOMAINS[domain].short)}">${rec.map(opt).join('')}</optgroup>`;
      html += `<optgroup label="Other specialists">${others.map(opt).join('')}</optgroup>`;
    } else {
      html += `<optgroup label="Our specialists">${DOCS.map(opt).join('')}</optgroup>`;
    }
    docSelect.innerHTML = html;
    docSelect.value = DOCS.some((d) => d.id === prev) ? prev : '';
  }
  populateDoctors('');

  function showStep(n, { scroll = true, focus = true } = {}) {
    current = n;
    form.classList.remove('is-sent');
    steps.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.step) === n));
    stepItems.forEach((li, i) => {
      li.classList.toggle('is-active', i + 1 === Math.min(n, 3));
      li.classList.toggle('is-done', i + 1 < n);
    });
    bar.style.width = `${n >= 4 ? 100 : (n / 3) * 100}%`;
    btnPrev.hidden = n === 1;
    $('span', btnNext).textContent = n === 3 ? 'Review request' : 'Continue';
    nav.hidden = n === 4;
    if (scroll) {
      const top = form.getBoundingClientRect().top;
      if (top < 60 || top > window.innerHeight * 0.5) {
        window.scrollTo({ top: window.scrollY + top - (header.offsetHeight + 16), behavior: scrollBehavior });
      }
    }
    if (focus) {
      const title = $('.step__title', steps[n - 1]);
      if (title) title.focus({ preventScroll: true });
    }
  }

  function markInvalid(el, msg) {
    const wrap = el.closest('.field') || el;
    wrap.classList.add('is-invalid');
    const err = $('.error', wrap);
    if (err && msg) err.textContent = msg;
  }

  function validate(n) {
    const step = steps[n - 1];
    $$('.is-invalid', form).forEach((el) => el.classList.remove('is-invalid'));
    step.classList.remove('is-invalid');
    let ok = true;

    if (n === 1 && !$('input[name="service"]:checked', form)) {
      step.classList.add('is-invalid');
      ok = false;
    }
    if (n === 2) {
      if (!dateInput.value) { markInvalid(dateInput, 'Please choose a preferred date.'); ok = false; }
      else if (dateInput.value < dateInput.min) { markInvalid(dateInput, 'Please choose today or a later date.'); ok = false; }
      else if (dateInput.value > dateInput.max) { markInvalid(dateInput, 'Please choose a date within the next 3 months.'); ok = false; }
      if (!$('input[name="time"]:checked', form)) { markInvalid($('#timeField')); ok = false; }
    }
    if (n === 3) {
      if (F('name').value.trim().length < 2) { markInvalid(F('name')); ok = false; }
      const digits = F('phone').value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) { markInvalid(F('phone')); ok = false; }
    }

    if (!ok) {
      step.classList.remove('shake');
      void step.offsetWidth; // restart the animation
      step.classList.add('shake');
      const first = $('.is-invalid input, .is-invalid select, .is-invalid textarea', step) ||
        (step.classList.contains('is-invalid') ? $('input', step) : null);
      if (first) first.focus({ preventScroll: false });
    }
    return ok;
  }

  form.addEventListener('animationend', (e) => { if (e.animationName === 'shake') e.target.classList.remove('shake'); });
  form.addEventListener('input', (e) => {
    const wrap = e.target.closest('.is-invalid');
    if (wrap) wrap.classList.remove('is-invalid');
  });
  form.addEventListener('change', (e) => {
    if (e.target.name === 'service') {
      steps[0].classList.remove('is-invalid');
      populateDoctors(e.target.dataset.domain);
    }
    const wrap = e.target.closest('.is-invalid');
    if (wrap) wrap.classList.remove('is-invalid');
  });

  function bookingData() {
    const doc = DOCS.find((d) => d.id === docSelect.value);
    return {
      service: ($('input[name="service"]:checked', form) || {}).value || '',
      doctor: doc ? `${doc.name} (${doc.role})` : 'No preference',
      mode: ($('input[name="mode"]:checked', form) || {}).value || '',
      date: fmtDate(dateInput.value),
      time: ($('input[name="time"]:checked', form) || {}).value || '',
      name: F('name').value.trim(),
      phone: F('phone').value.trim(),
      attendee: F('attendee').value,
      first: F('firstVisit').checked ? 'Yes' : 'No',
      note: F('note').value.trim(),
    };
  }

  function bookingMessage(d) {
    const lines = [
      `Hello ${CONFIG.clinic}, I'd like to request an appointment.`,
      '',
      `• Service: ${d.service}`,
      `• Specialist: ${d.doctor}`,
      `• Session type: ${d.mode}`,
      `• Preferred date: ${d.date}`,
      `• Preferred time: ${d.time}`,
      '',
      `• Name: ${d.name}`,
      `• Phone: ${d.phone}`,
      `• Session for: ${d.attendee}`,
      `• First visit: ${d.first}`,
    ];
    if (d.note) lines.push('', `Note: ${d.note}`);
    lines.push('', 'Please confirm an available slot. Thank you!');
    return lines.join('\n');
  }

  function buildSummary() {
    const d = bookingData();
    const rows = [
      ['Service', d.service], ['Specialist', d.doctor], ['Session', d.mode],
      ['Date', d.date], ['Time', d.time], ['Name', d.name], ['Phone', d.phone], ['For', d.attendee],
    ];
    $('#summaryList').innerHTML = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const msg = bookingMessage(d);
    $('#waPreviewText').textContent = msg;
    const now = new Date();
    $('#waPreviewTime').textContent = now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    const wa = waLink(msg);
    $('#sendWa').href = wa;
    $('#resendWa').href = wa;
    $('#sendMail').href = mailLink(`Appointment request: ${d.name}`, msg);
    $('#successName').textContent = d.name.split(/\s+/)[0] || 'friend';
  }

  btnNext.addEventListener('click', () => {
    if (!validate(current)) return;
    if (current === 3) { buildSummary(); showStep(4); }
    else showStep(current + 1);
  });
  btnPrev.addEventListener('click', () => showStep(Math.max(1, current - 1)));
  form.addEventListener('submit', (e) => { e.preventDefault(); if (current < 4) btnNext.click(); });
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.matches('input:not([type="radio"]):not([type="checkbox"])') && current < 4) {
      e.preventDefault();
      btnNext.click();
    }
  });
  $('#editBooking').addEventListener('click', () => showStep(3));
  ['#sendWa', '#sendMail'].forEach((sel) => {
    $(sel).addEventListener('click', () => {
      setTimeout(() => {
        form.classList.add('is-sent');
        const h = $('.booking__success h3', form);
        if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      }, 350);
    });
  });
  $('#bookAgain').addEventListener('click', () => {
    form.reset();
    populateDoctors('');
    showStep(1);
  });

  function prefillBooking({ domain, doctorId } = {}) {
    const hasDomain = typeof domain === 'string';
    if (hasDomain) {
      const radio = $(`input[name="service"][data-domain="${domain}"]`, form);
      if (radio) radio.checked = true;
      populateDoctors(domain);
    }
    if (doctorId) docSelect.value = doctorId;
    showStep(hasDomain ? 2 : 1, { scroll: false, focus: false });
    const target = $('#book');
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - header.offsetHeight, behavior: scrollBehavior });
    setTimeout(() => {
      const title = $('.step__title', steps[current - 1]);
      if (title) title.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 700);
  }

  /* ---------- Global click handling ---------- */
  document.addEventListener('click', (e) => {
    const svc = e.target.closest('[data-book-service]');
    if (svc) {
      e.preventDefault();
      prefillBooking({ domain: svc.dataset.bookService });
      return;
    }
    const bookDoc = e.target.closest('[data-book-doc]');
    if (bookDoc) {
      e.preventDefault();
      const d = DOCS.find((x) => x.id === bookDoc.dataset.bookDoc);
      if (!d) return;
      if (modal && modal.open) closeModal();
      const cur = selectedDomain();
      prefillBooking({ domain: d.domains.includes(cur) ? cur : d.domains[0], doctorId: d.id });
      toast(`Booking with ${d.name}. Pick a date & time.`);
      return;
    }
    const prof = e.target.closest('[data-profile]');
    if (prof) { openProfile(prof.dataset.profile); return; }

    const wa = e.target.closest('a[href^="https://wa.me/"]');
    if (wa) toast('Opening WhatsApp…');
  });

  /* ---------- Contact form ---------- */
  const cForm = $('#contactForm');
  if (cForm) {
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      $$('.is-invalid', cForm).forEach((el) => el.classList.remove('is-invalid'));
      const name = cForm.elements.namedItem('cname');
      const msg = cForm.elements.namedItem('cmsg');
      let ok = true;
      if (name.value.trim().length < 2) { markInvalid(name); ok = false; }
      if (msg.value.trim().length < 3) { markInvalid(msg); ok = false; }
      if (!ok) { ($('.is-invalid input, .is-invalid textarea', cForm) || name).focus(); return; }

      const contact = cForm.elements.namedItem('ccontact').value.trim();
      const topic = cForm.elements.namedItem('ctopic').value;
      const text = [
        `Hello ${CONFIG.clinic},`,
        '',
        msg.value.trim(),
        '',
        `Name: ${name.value.trim()}`,
        contact ? `Contact: ${contact}` : null,
        topic ? `Topic: ${topic}` : null,
      ].filter((l) => l !== null).join('\n');

      const via = e.submitter && e.submitter.value === 'mail' ? 'mail' : 'wa';
      if (via === 'mail') {
        window.location.href = mailLink(`Website enquiry${topic ? `: ${topic}` : ''}`, text);
        toast('Opening your email app…');
      } else {
        window.open(waLink(text), '_blank', 'noopener');
        toast('Opening WhatsApp…');
      }
    });
    cForm.addEventListener('input', (e) => {
      const wrap = e.target.closest('.is-invalid');
      if (wrap) wrap.classList.remove('is-invalid');
    });
  }

  /* ---------- Guided breathing ---------- */
  const bCircle = $('#breatheCircle');
  const bLabel = $('#breatheLabel');
  const bCount = $('#breatheCount');
  const bBtn = $('#breatheBtn');
  const bDots = $$('.breathe__dots span');
  const PHASES = [
    { label: 'Breathe in', secs: 4, scale: 1 },
    { label: 'Hold', secs: 4, scale: 1 },
    { label: 'Breathe out', secs: 6, scale: 0.6 },
  ];
  const CYCLES = 4;
  let breathRun = 0;
  const bBtnLabel = () => $('span', bBtn);

  function stopBreath(message) {
    breathRun += 1;
    bCircle.style.setProperty('--phase', '1.2s');
    bCircle.style.transform = 'scale(0.6)';
    bLabel.textContent = message || 'Ready when you are';
    bCount.textContent = '';
    bBtn.setAttribute('aria-pressed', 'false');
    bBtnLabel().textContent = message ? 'Breathe again' : 'Start a 1-minute pause';
    if (!message) bDots.forEach((d) => d.classList.remove('is-done', 'is-current'));
  }

  function startBreath() {
    const token = ++breathRun;
    let cycle = 0;
    let phase = 0;
    bDots.forEach((d) => d.classList.remove('is-done', 'is-current'));
    bBtn.setAttribute('aria-pressed', 'true');
    bBtnLabel().textContent = 'Stop';

    const runPhase = () => {
      if (token !== breathRun) return;
      if (phase >= PHASES.length) {
        bDots[cycle].classList.remove('is-current');
        bDots[cycle].classList.add('is-done');
        phase = 0;
        cycle += 1;
      }
      if (cycle >= CYCLES) { stopBreath('Well done. Notice how you feel.'); return; }
      bDots[cycle].classList.add('is-current');
      const p = PHASES[phase];
      bCircle.style.setProperty('--phase', `${p.secs}s`);
      bCircle.style.transform = `scale(${p.scale})`;
      bLabel.textContent = p.label;
      let left = p.secs;
      bCount.textContent = left;
      const tick = () => {
        if (token !== breathRun) return;
        left -= 1;
        if (left > 0) { bCount.textContent = left; setTimeout(tick, 1000); }
        else { phase += 1; runPhase(); }
      };
      setTimeout(tick, 1000);
    };
    runPhase();
  }

  if (bBtn) bBtn.addEventListener('click', () => (bBtn.getAttribute('aria-pressed') === 'true' ? stopBreath() : startBreath()));

  /* ---------- Welcome nudge for first-time visitors ---------- */
  const nudge = $('#nudge');
  if (nudge && !store.get('sbl-nudged')) {
    setTimeout(() => {
      const feel = $('#feel');
      if (!feel || window.scrollY > feel.offsetTop - 300 || document.body.classList.contains('menu-open')) return;
      nudge.hidden = false;
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => nudge.classList.add('is-visible')));
      store.set('sbl-nudged', '1');
    }, 7000);
    const hideNudge = () => {
      nudge.classList.remove('is-visible');
      setTimeout(() => { nudge.hidden = true; }, 500);
    };
    $('.nudge__close', nudge).addEventListener('click', hideNudge);
    $('.nudge__link', nudge).addEventListener('click', hideNudge);
    window.addEventListener('scroll', () => {
      const feel = $('#feel');
      if (!nudge.hidden && feel && window.scrollY > feel.offsetTop - 200) hideNudge();
    }, { passive: true });
  }

  /* ---------- Footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
