/* =========================================================
   Linomee Gold House — interactions
   GSAP + ScrollTrigger + Lenis (loaded from CDN)
   ========================================================= */
(() => {
  'use strict';

  // Always start at the top: pinned sections must be measured before any restored scroll
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const WA_NUMBER = '94742796424';
  const STORE_KEY = 'lgh-bag-v1';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add('js');

  const PRODUCTS = window.LGH_PRODUCTS || [];
  const CATS = window.LGH_CATEGORIES || [];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const catName = id => (CATS.find(c => c.id === id) || {}).name || '';
  const img = p => `assets/images/${p.img}.jpg`;
  const fmt = n => 'Rs. ' + n.toLocaleString('en-LK');
  const priceLabel = p => p.price == null ? 'Price on request' : (p.from ? 'From ' : '') + fmt(p.price);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (reduced || !hasGSAP) root.classList.add('static-layout');

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
  if (hasGSAP && !reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; // Lenis may reset this
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToEl = (target) => {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.4, force: true });
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };
  const lockScroll = on => {
    document.body.classList.toggle('no-scroll', on);
    if (lenis) on ? lenis.stop() : lenis.start();
  };

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2 || !$(id)) return;
    e.preventDefault();
    closeMenu();
    scrollToEl(id);
  }));

  /* ---------------- header / menu / progress ---------------- */
  const header = $('#header');
  const burger = $('#burger');
  const nav = $('#nav');
  function closeMenu() { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const hide = y > 500 && y > lastY && !nav.classList.contains('is-open');
    header.classList.toggle('is-hidden', hide);
    root.style.setProperty('--hdr', hide ? '0px' : header.offsetHeight + 'px');
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  $('#year').textContent = new Date().getFullYear();

  /* ---------------- cursor + magnetic ---------------- */
  const cursor = $('#cursor');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && hasGSAP) {
    const xTo = gsap.quickTo(cursor, 'x', { duration: .35, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: .35, ease: 'power3' });
    window.addEventListener('mousemove', e => { xTo(e.clientX); yTo(e.clientY); });
    document.addEventListener('mouseover', e => {
      cursor.classList.toggle('is-hover', !!e.target.closest('a, button, .card__media, .cat, select, input, label'));
    });
    $$('.magnetic').forEach(m => {
      m.addEventListener('mousemove', e => {
        const r = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .4, ease: 'power3' });
      });
      m.addEventListener('mouseleave', () => gsap.to(m, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
    });
  }

  /* ---------------- gold dust canvas ---------------- */
  (function dust() {
    const c = $('#dust');
    if (!c || reduced) return;
    const ctx = c.getContext('2d');
    let w, h, dpr, parts = [], mouse = { x: -999, y: -999 }, running = true;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.offsetWidth; h = c.offsetHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, w / 14));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .4,
        vy: -(Math.random() * .35 + .08), vx: (Math.random() - .5) * .15, t: Math.random() * Math.PI * 2
      }));
    };
    resize();
    window.addEventListener('resize', resize);
    c.parentElement.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) requestAnimationFrame(tick); }).observe(c);
    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.t += .03; p.x += p.vx; p.y += p.vy;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 1.6; p.y += dy / d * 1.6; }
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        const a = .35 + Math.sin(p.t) * .3;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,212,138,${a})`; ctx.shadowColor = '#d4a64a'; ctx.shadowBlur = 8; ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------------- build dynamic sections ---------------- */
  // Scatter field: only photos without printed price tags
  const SCATTER = ['blossom-set', 'swirl-necklace', 'leaf-cuff-bangle', 'sunburst-earrings', 'feather-pendant-chain', 'blossom-ring',
    'flower-pendant', 'evil-eye-necklace', 'engraved-bangle', 'ornate-cross-pendant', 'twisted-chains', 'emerald-ring'];
  const field = $('#scatterField');
  field.innerHTML = SCATTER.map(s => `<figure class="s-card"><img src="assets/images/${s}.jpg" alt="" loading="lazy" /></figure>`).join('');

  // Collections
  const track = $('#collectionsTrack');
  track.innerHTML = CATS.map((c, i) => {
    const n = PRODUCTS.filter(p => p.cat === c.id).length;
    return `<button class="cat" data-cat="${c.id}" aria-label="Shop ${c.name}">
      <img src="${c.img}" alt="" loading="lazy" />
      <span class="cat__go"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></span>
      <span class="cat__meta"><span class="cat__n">${String(i + 1).padStart(2, '0')} · ${n} pieces</span>
      <span class="cat__name">${c.name}</span><span class="cat__si">${c.si}</span></span></button>`;
  }).join('');
  track.addEventListener('click', e => {
    const b = e.target.closest('.cat'); if (!b) return;
    setFilter(b.dataset.cat); scrollToEl('#shop');
  });

  // Spotlight
  const SPOT = ['p25', 'p33', 'p22', 'p03'].map(id => byId[id]).filter(Boolean);
  $('#spotText').innerHTML = SPOT.map((p, i) => `<div class="spot-item" data-i="${i}">
      <h3>${p.name}</h3><div class="price">${priceLabel(p)}</div><p>${p.desc}</p>
      <button class="btn btn--ghost" data-view="${p.id}"><span>View piece</span></button></div>`).join('');
  $('#spotStack').innerHTML = SPOT.map((p, i) => `<figure class="spot-card" style="z-index:${SPOT.length - i}"><img src="${img(p)}" alt="${p.name}" loading="lazy" /></figure>`).join('');
  $('#spotDots').innerHTML = SPOT.map((_, i) => `<span class="${i ? '' : 'is-on'}"></span>`).join('');
  const setSpot = i => {
    $$('.spot-item').forEach((el, k) => { el.style.opacity = k === i ? 1 : 0; el.style.visibility = k === i ? 'visible' : 'hidden'; });
    $$('#spotDots span').forEach((d, k) => d.classList.toggle('is-on', k === i));
  };
  setSpot(0);

  /* ---------------- shop ---------------- */
  const grid = $('#grid');
  const state = { cat: 'all', q: '', sort: 'featured' };
  const chips = $('#chips');
  chips.innerHTML = [{ id: 'all', name: 'All' }, ...CATS].map(c => {
    const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c.id).length;
    return `<button class="chip${c.id === 'all' ? ' is-on' : ''}" role="tab" data-cat="${c.id}">${c.name}<small>${n}</small></button>`;
  }).join('');
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) setFilter(b.dataset.cat); });
  function setFilter(cat) {
    state.cat = cat;
    $$('.chip', chips).forEach(c => c.classList.toggle('is-on', c.dataset.cat === cat));
    renderGrid();
  }
  $('#search').addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });

  function renderGrid() {
    let list = PRODUCTS.filter(p => (state.cat === 'all' || p.cat === state.cat) &&
      (!state.q || (p.name + ' ' + p.desc + ' ' + catName(p.cat)).toLowerCase().includes(state.q)));
    const pv = p => p.price == null ? Infinity : p.price;
    if (state.sort === 'low') list.sort((a, b) => pv(a) - pv(b));
    if (state.sort === 'high') list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (state.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    $('#empty').hidden = list.length > 0;
    grid.innerHTML = list.map(p => `
      <article class="card" data-id="${p.id}">
        <div class="card__media" data-view="${p.id}" tabindex="0" role="button" aria-label="View ${p.name}">
          ${p.badge ? `<span class="card__badge">${p.badge}</span>` : ''}
          ${p.poster ? `<img class="card__bg" src="${img(p)}" alt="" aria-hidden="true" loading="lazy" />` : ''}
          <img class="card__img${p.poster ? ' contain' : ''}" src="${img(p)}" alt="${p.name}" loading="lazy" />
          <span class="card__glare"></span>
          <div class="card__quick">
            <button class="qa-add" data-add="${p.id}">${p.price == null ? 'Add &amp; ask price' : 'Add to bag'}</button>
            <button class="qa-view" data-view="${p.id}">Quick view</button>
          </div>
        </div>
        <div class="card__info">
          <div><h3 class="card__name">${p.name}</h3><div class="card__cat">${catName(p.cat)}</div></div>
          <div class="card__price${p.price == null ? ' req' : ''}">${priceLabel(p)}</div>
        </div>
      </article>`).join('');
    if (hasGSAP && !reduced) {
      gsap.fromTo($$('.card', grid), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .045, overwrite: true });
      ScrollTrigger.refresh();
    }
  }
  renderGrid();

  // tilt + glare
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
    grid.addEventListener('mousemove', e => {
      const m = e.target.closest('.card__media'); if (!m) return;
      const r = m.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      m.style.transform = `rotateY(${(px - .5) * 10}deg) rotateX(${(.5 - py) * 10}deg)`;
      m.style.setProperty('--gx', px * 100 + '%'); m.style.setProperty('--gy', py * 100 + '%');
    });
    grid.addEventListener('mouseout', e => {
      const m = e.target.closest('.card__media');
      if (m && !m.contains(e.relatedTarget)) m.style.transform = '';
    });
  }

  // delegated clicks: add / view
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { e.stopPropagation(); addToBag(add.dataset.add, 1, add.closest('.card')?.querySelector('.card__img')); return; }
    const view = e.target.closest('[data-view]');
    if (view) openQuickView(view.dataset.view);
  });
  grid.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card__media')) { e.preventDefault(); openQuickView(e.target.dataset.view); }
  });

  /* ---------------- quick view ---------------- */
  const modal = $('#modal');
  let qv = { id: null, qty: 1 };
  function openQuickView(id) {
    const p = byId[id]; if (!p) return;
    qv = { id, qty: 1 };
    $('#qvImg').src = img(p); $('#qvImg').alt = p.name;
    $('#qvCat').textContent = catName(p.cat);
    $('#qvName').textContent = p.name;
    $('#qvPrice').textContent = priceLabel(p);
    $('#qvDesc').textContent = p.desc;
    $('#qvQty').textContent = '1';
    $('#qvAdd span').textContent = p.price == null ? 'Add & ask price' : 'Add to bag';
    $('#qvAsk').href = waLink(`Hello Linomee Gold House! I'm interested in "${p.name}" (${priceLabel(p)}). Could you share the price, weight and availability?`);
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); lockScroll(true);
    setTimeout(() => $('.modal__close', modal).focus(), 50);
  }
  function closeQuickView() { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); lockScroll(false); }
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeQuickView(); });
  $('#qvMinus').addEventListener('click', () => { qv.qty = Math.max(1, qv.qty - 1); $('#qvQty').textContent = qv.qty; });
  $('#qvPlus').addEventListener('click', () => { qv.qty = Math.min(20, qv.qty + 1); $('#qvQty').textContent = qv.qty; });
  $('#qvAdd').addEventListener('click', () => { addToBag(qv.id, qv.qty, $('#qvImg')); closeQuickView(); });

  /* ---------------- bag ---------------- */
  let bag = {};
  try { bag = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (_) { bag = {}; }
  Object.keys(bag).forEach(id => { if (!byId[id]) delete bag[id]; });
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(bag)); } catch (_) {} };
  const bagCount = () => Object.values(bag).reduce((a, b) => a + b, 0);

  function addToBag(id, qty = 1, fromImg) {
    const p = byId[id]; if (!p) return;
    bag[id] = Math.min(20, (bag[id] || 0) + qty);
    save(); renderBag();
    flyToCart(fromImg);
    toast(`<b>${p.name}</b> added to your bag`);
  }
  function flyToCart(fromImg) {
    const btn = $('#cartOpen');
    const bump = () => { btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump'); };
    if (!fromImg || !hasGSAP || reduced) return bump();
    const a = fromImg.getBoundingClientRect(), b = btn.getBoundingClientRect();
    const ghost = fromImg.cloneNode();
    Object.assign(ghost.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', objectFit: 'cover', borderRadius: '16px', zIndex: 170, pointerEvents: 'none' });
    document.body.appendChild(ghost);
    gsap.to(ghost, {
      left: b.left + b.width / 2 - 20, top: b.top + b.height / 2 - 20, width: 40, height: 40, borderRadius: '50%', opacity: .4,
      duration: .9, ease: 'power3.inOut', onComplete: () => { ghost.remove(); bump(); header.classList.remove('is-hidden'); }
    });
  }
  function renderBag() {
    const ids = Object.keys(bag);
    const count = bagCount();
    $('#cartCount').textContent = count;
    $('#bagCount').textContent = count ? `(${count})` : '';
    $('#bagEmpty').hidden = ids.length > 0;
    $('#bagFoot').hidden = ids.length === 0;
    $('#bag').innerHTML = ids.map(id => {
      const p = byId[id];
      return `<li data-id="${id}">
        <img src="${img(p)}" alt="" />
        <div><h4>${p.name}</h4><div class="bp${p.price == null ? ' req' : ''}">${priceLabel(p)}</div>
          <div class="qty"><button type="button" data-dec="${id}" aria-label="Decrease">−</button><span>${bag[id]}</span><button type="button" data-inc="${id}" aria-label="Increase">+</button></div></div>
        <button type="button" class="rm" data-rm="${id}">Remove</button></li>`;
    }).join('');
    const t = totals();
    $('#subtotal').textContent = fmt(t.sum);
    const note = $('#onRequestNote');
    note.hidden = t.req === 0 && !t.from;
    note.textContent = [
      t.req ? `+ ${t.req} piece${t.req > 1 ? 's' : ''} priced on request.` : '',
      t.from ? 'Some prices are starting prices.' : '',
      'Final price follows the gold rate on the day.'
    ].filter(Boolean).join(' ');
  }
  function totals() {
    let sum = 0, req = 0, from = false;
    for (const [id, q] of Object.entries(bag)) {
      const p = byId[id];
      if (p.price == null) req += q; else { sum += p.price * q; if (p.from) from = true; }
    }
    return { sum, req, from };
  }
  $('#bag').addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const id = t.dataset.inc || t.dataset.dec || t.dataset.rm;
    if (t.dataset.inc) bag[id] = Math.min(20, bag[id] + 1);
    if (t.dataset.dec) { bag[id] -= 1; if (bag[id] < 1) delete bag[id]; }
    if (t.dataset.rm) delete bag[id];
    save(); renderBag();
    if (!Object.keys(bag).length) showStep(1);
  });
  renderBag();

  const drawer = $('#drawer');
  const openCart = () => { showStep(1); drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); lockScroll(true); };
  const closeCart = () => { drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); lockScroll(false); };
  $('#cartOpen').addEventListener('click', openCart);
  drawer.addEventListener('click', e => { if (e.target.closest('[data-close-cart]')) closeCart(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeQuickView(); closeCart(); closeMenu(); } });

  function showStep(n) {
    $$('.drawer__step', drawer).forEach(s => { s.hidden = s.dataset.step !== String(n); });
    $$('[data-step-label]', drawer).forEach(s => s.classList.toggle('is-on', s.dataset.stepLabel === String(n)));
  }
  $('#toDetails').addEventListener('click', () => showStep(2));
  $('#backToBag').addEventListener('click', () => showStep(1));

  const form = $('#checkout');
  form.addEventListener('change', e => {
    if (e.target.name === 'method') $('.addr', form).hidden = e.target.value !== 'Delivery';
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const bad = [];
    if (!d.name || d.name.trim().length < 2) bad.push('name');
    if (!/^[+\d][\d\s-]{8,}$/.test((d.phone || '').trim())) bad.push('phone');
    if (d.method === 'Delivery' && !(d.address || '').trim()) bad.push('address');
    $$('input, textarea', form).forEach(i => i.classList.toggle('is-invalid', bad.includes(i.name)));
    if (bad.length) { toast('Please check the highlighted fields'); return; }
    if (!bagCount()) { toast('Your bag is empty'); return; }

    const lines = Object.entries(bag).map(([id, q], i) => {
      const p = byId[id];
      const pr = p.price == null ? 'Price on request' : `${p.from ? 'from ' : ''}${fmt(p.price * q)}`;
      return `${i + 1}. ${p.name} × ${q}: ${pr}`;
    });
    const t = totals();
    const msg = [
      'Hello Linomee Gold House! I would like to order:', '',
      ...lines, '',
      `Indicative total: ${fmt(t.sum)}${t.req ? ` (+${t.req} on request)` : ''}`, '',
      `Name: ${d.name.trim()}`,
      `Phone: ${d.phone.trim()}`,
      `Method: ${d.method}`,
      d.method === 'Delivery' ? `Address: ${d.address.trim()}` : '',
      d.notes && d.notes.trim() ? `Notes: ${d.notes.trim()}` : '',
      '', 'Please confirm the final price, weight and availability. Thank you!'
    ].filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
    const url = waLink(msg);
    window.__lastWhatsAppUrl = url; // handy for testing
    window.open(url, '_blank', 'noopener');
    toast('Opening WhatsApp with your order…');
  });

  function waLink(text) { return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`; }

  let toastT;
  function toast(html) {
    const t = $('#toast'); t.innerHTML = html; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
  }

  /* ---------------- reels: play when visible ---------------- */
  const vio = new IntersectionObserver(entries => entries.forEach(en => {
    const v = en.target;
    if (en.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), { threshold: .35 });
  $$('video[data-autoplay]').forEach(v => vio.observe(v));

  /* ---------------- counters ---------------- */
  function runCounters() {
    $$('[data-count]').forEach(el => {
      const end = +el.dataset.count, suf = el.dataset.suffix || '';
      if (!hasGSAP || reduced) { el.textContent = end + suf; return; }
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf; } });
    });
  }

  /* ---------------- no-GSAP fallback ---------------- */
  if (!hasGSAP) {
    $('#loader').remove(); document.body.classList.remove('is-loading');
    $$('.reveal-up').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    runCounters();
    return;
  }

  /* ---------------- loader + hero intro ---------------- */
  const loader = $('#loader');
  const ll = $('#ll');
  const countEl = $('#loaderCount');
  const barEl = $('#loaderBar');

  // "LINOMEE GOLD HOUSE": each letter is a window onto the real wordmark image
  // (x ranges measured in the 447px logo canvas; the wordmark sits at y 344–385)
  const WORD_Y = 344, WORD_H = 41, CANVAS = 447;
  const LETTERS = [[34, 53], [53, 64.5], [64.5, 90.5], [90.5, 116.5], [116.5, 148], [148, 166.5], [166.5, 188.5],
    [188.5, 217], [217, 243.5], [243.5, 262], [262, 291],
    [291, 320.5], [320.5, 346], [346, 371], [371, 389], [389, 409]];
  LETTERS.forEach(([x0, x1]) => {
    const w = x1 - x0;
    const span = document.createElement('span');
    span.className = 'ltr';
    Object.assign(span.style, {
      left: (x0 / CANVAS * 100) + '%', top: (WORD_Y / CANVAS * 100) + '%',
      width: (w / CANVAS * 100) + '%', height: (WORD_H / CANVAS * 100) + '%'
    });
    span.innerHTML = `<img src="assets/logo/lg-word.png" alt="" style="width:${CANVAS / w * 100}%;left:${-x0 / w * 100}%;top:${-WORD_Y / WORD_H * 100}%" />`;
    ll.appendChild(span);
  });
  const letterImgs = $$('.ltr img', ll);

  // logo build: L rises, G is drawn round, the diamond drops in and sparkles, letters rise one by one
  const intro = gsap.timeline();
  intro
    .fromTo('.loader__glow', { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
    .to('.ll__ring circle', { strokeDashoffset: 0, duration: 2.6, ease: 'power2.inOut' }, .1)
    .fromTo('.ll__l', { clipPath: 'inset(100% 0% 0% 0%)', y: 24 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.1, ease: 'expo.out' }, .2)
    .fromTo('.ll__g', { '--sweep': '0deg' }, { '--sweep': '360deg', duration: 1.4, ease: 'power2.inOut' }, .55)
    .fromTo(letterImgs, { yPercent: 115 }, { yPercent: 0, duration: .8, ease: 'expo.out', stagger: .045 }, 1.25)
    .fromTo(letterImgs, { filter: 'brightness(2.4)' }, { filter: 'brightness(1)', duration: .9, stagger: .045 }, 1.25)
    .fromTo('.ll__d', { opacity: 0, y: -140, rotate: -140, scale: .2 }, { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 1, ease: 'back.out(1.9)' }, 1.6)
    .to('.ll__shine', { backgroundPosition: '-60% 0', duration: 1.2, ease: 'power2.inOut' }, 2.15)
    .fromTo('.ll__spark', { scale: 0, rotate: 0 }, { scale: 1.3, rotate: 90, duration: .35, ease: 'power2.out' }, 2.45)
    .to('.ll__spark', { scale: 0, rotate: 180, duration: .45, ease: 'power2.in' }, 2.8)
    .to(['.loader__meta', '.loader__bar'], { opacity: 1, duration: .8 }, 1.6);

  // progress: follows the intro, holds at 94% until hero assets are ready
  const prog = { v: 0 };
  const paint = () => { countEl.textContent = Math.round(prog.v); barEl.style.transform = `scaleX(${prog.v / 100})`; };
  gsap.to(prog, { v: 94, duration: intro.duration(), ease: 'power1.inOut', onUpdate: paint });
  const waitImgs = Promise.all($$('.hero img, .ll img').map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; })));
  const minTime = new Promise(r => setTimeout(r, reduced ? 0 : intro.duration() * 1000 + 150));
  Promise.race([Promise.all([waitImgs, minTime]), new Promise(r => setTimeout(r, 7000))]).then(() => {
    // reset any browser-restored scroll while the loader still covers the page
    ScrollTrigger.clearScrollMemory('manual');
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0);
    intro.progress(1);
    gsap.to(prog, { v: 100, duration: .35, onUpdate: paint });

    const finish = () => { loader.remove(); document.body.classList.remove('is-loading'); ScrollTrigger.refresh(); };
    const tl = gsap.timeline({ delay: .45, onComplete: finish });
    tl.to(letterImgs, { yPercent: -115, duration: .45, ease: 'power2.in', stagger: .015 })
      .to(['.loader__meta', '.loader__bar', '.ll__ring', '.loader__glow'], { opacity: 0, duration: .4 }, 0);

    // the logo flies into its place in the header
    const target = $('#brandMark');
    // make sure the header is in its resting place (a restored scroll may have hidden it)
    header.style.transition = 'none';
    header.classList.remove('is-hidden', 'is-scrolled');
    void header.offsetHeight;
    const tr = target && target.getBoundingClientRect();
    requestAnimationFrame(() => { header.style.transition = ''; });
    if (tr && tr.width) {
      const lr = ll.getBoundingClientRect();
      const s = lr.width / CANVAS;              // canvas px -> screen px
      const mx = 33 * s, my = 58 * s, mw = 375 * s; // mark bounding box inside the canvas
      gsap.set(ll, { transformOrigin: `${mx}px ${my}px` });
      tl.to(ll, { x: tr.left - (lr.left + mx), y: tr.top - (lr.top + my), scale: tr.width / mw, duration: 1.25, ease: 'expo.inOut' }, .35);
    } else {
      tl.to(ll, { opacity: 0, scale: .9, duration: .5 }, .35);
    }
    tl.to('.loader__curtain--top', { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, .45)
      .to('.loader__curtain--bottom', { yPercent: 100, duration: 1.15, ease: 'expo.inOut' }, .45)
      .add(heroIntro(), .95);
  });

  function heroIntro() {
    const tl = gsap.timeline();
    tl.fromTo('.hero__bg img', { scale: 1.22, opacity: 0 }, { scale: 1.06, opacity: 1, duration: 2.6, ease: 'expo.out' }, 0)
      .from('.hero__title .line > span', { yPercent: 115, rotate: 4, duration: 1.3, ease: 'expo.out', stagger: .12 }, 0)
      .to('.hero .reveal-up', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .1 }, .2)
      .from('.arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.5, ease: 'expo.inOut' }, 0)
      .from('.arch-ring', { scale: .6, opacity: 0, duration: 1.6, ease: 'expo.out' }, .3)
      .from('.float-card', { scale: 0, opacity: 0, rotate: 0, duration: 1.2, ease: 'back.out(1.6)', stagger: .1 }, .6)
      .from('.hero__badge', { scale: 0, rotate: -90, duration: 1, ease: 'back.out(1.7)' }, .9)
      .add(runCounters, .6);
    return tl;
  }

  /* hero mouse parallax */
  const stage = $('#heroStage');
  if (window.matchMedia('(hover: hover)').matches && !reduced) {
    const cards = $$('.float-card');
    $('#hero').addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      cards.forEach(c => { const d = +c.dataset.depth; gsap.to(c, { x: x * 50 * d, y: y * 40 * d, duration: 1.2, ease: 'power3.out' }); });
      gsap.to('.arch', { rotateY: x * 8, rotateX: -y * 8, duration: 1.2, ease: 'power3.out', transformPerspective: 900 });
      gsap.to('.hero__bg', { x: x * -24, y: y * -16, duration: 1.6, ease: 'power3.out' });
    });
  }

  /* ---------------- scroll animations ---------------- */
  const mm = gsap.matchMedia();

  // generic reveals (all sizes)
  if (!reduced) {
    gsap.utils.toArray('.display:not(.hero .display), .eyebrow:not(.hero .eyebrow), .pcard, .social, .contact li, .shop__note').forEach(el => {
      gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    gsap.from('.footer__big', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 85%' } });
    gsap.to('.visit__img img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.promise__bg', { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.promise', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.phone--a', { y: 160, rotate: -16, ease: 'none', scrollTrigger: { trigger: '.moments', start: 'top bottom', end: 'center center', scrub: 1 } });
    gsap.from('.phone--b', { y: 260, rotate: 18, ease: 'none', scrollTrigger: { trigger: '.moments', start: 'top bottom', end: 'center center', scrub: 1 } });
    gsap.from('.shop', { borderRadius: '120px 120px 0 0', ease: 'none', scrollTrigger: { trigger: '.shop', start: 'top bottom', end: 'top 30%', scrub: true } });
  }

  // DESKTOP / TABLET: pinned set-pieces
  mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
    /* hero exit: cards fly apart, arch zooms */
    const heroOut = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    heroOut.to('.fc-1', { xPercent: -260, yPercent: -180, rotate: -40 }, 0)
      .to('.fc-2', { xPercent: 260, yPercent: -220, rotate: 45 }, 0)
      .to('.fc-3', { xPercent: -300, yPercent: 160, rotate: 30 }, 0)
      .to('.fc-4', { xPercent: 280, yPercent: 200, rotate: -35 }, 0)
      .to('.arch', { scale: 1.18, yPercent: 10 }, 0)
      .to('.hero__copy', { yPercent: -25, opacity: 0 }, 0)
      .to('.hero__badge', { rotate: 180, scale: .6, opacity: 0 }, 0)
      .to('.hero__bg img', { yPercent: 14, scale: 1.16, ease: 'none' }, 0);

    /* scatter → land in a frame around the headline */
    const cards = $$('.s-card', field);
    const slots = () => {
      const W = innerWidth, H = innerHeight;
      const cw = Math.min(W * .11, 170), ch = cw * 1.25, gx = cw * 1.18;
      const topY = -H / 2 + ch / 2 + H * .1, botY = H / 2 - ch / 2 - H * .06;
      const s = [];
      for (let i = 0; i < 5; i++) s.push([(i - 2) * gx * 1.12, topY + (i % 2) * 14]);
      for (let i = 0; i < 5; i++) s.push([(i - 2) * gx * 1.12, botY - (i % 2) * 14]);
      s.push([-W / 2 + cw * .9, 0]); s.push([W / 2 - cw * .9, 0]);
      return { s, cw };
    };
    let layout = slots();
    cards.forEach(c => c.style.setProperty('--w', layout.cw + 'px'));
    const rnd = gsap.utils.random;
    const seeds = cards.map(() => ({ x: rnd(-1, 1), y: rnd(.6, 1.4) * (Math.random() < .5 ? -1 : 1), r: rnd(-70, 70), s: rnd(.5, 1.3) }));
    gsap.set(cards, { xPercent: -50, yPercent: -50 });
    const sc = gsap.timeline({
      scrollTrigger: {
        trigger: '#scatter', start: 'top top', end: '+=220%', pin: '.scatter__pin', scrub: 1.2, invalidateOnRefresh: true,
        onRefresh: () => { layout = slots(); cards.forEach(c => c.style.setProperty('--w', layout.cw + 'px')); }
      }
    });
    sc.fromTo(cards, {
      x: i => seeds[i].x * innerWidth * .75, y: i => seeds[i].y * innerHeight, rotate: i => seeds[i].r, scale: i => seeds[i].s, opacity: 0
    }, {
      x: i => gsap.utils.interpolate(seeds[i].x * innerWidth * .4, 0, .5), y: i => seeds[i].y * innerHeight * .25,
      rotate: i => seeds[i].r * .5, scale: 1.1, opacity: 1, ease: 'power2.out', stagger: .03, duration: 1
    })
      .to(cards, {
        x: i => layout.s[i][0], y: i => layout.s[i][1], rotate: i => (i % 2 ? 4 : -4), scale: 1,
        ease: 'power3.inOut', stagger: .04, duration: 1.2
      })
      .fromTo('.scatter__head', { scale: .85, opacity: .25 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' }, .4)
      .to(cards, { rotate: 0, duration: .5, ease: 'power1.out' });

    /* horizontal collections */
    const intro = $('.collections__intro');
    const dist = () => track.offsetLeft + track.scrollWidth - innerWidth + 40;
    const hTween = gsap.to([intro, track], {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#collections', start: 'top top', end: () => '+=' + dist(), pin: '.collections__pin', scrub: 1, invalidateOnRefresh: true }
    });
    $$('.cat', track).forEach(c => {
      gsap.fromTo($('img', c), { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true } });
      gsap.from(c, { y: 80, rotate: 3, opacity: .3, ease: 'power2.out', scrollTrigger: { trigger: c, containerAnimation: hTween, start: 'left 95%', end: 'left 60%', scrub: true } });
    });

  });

  // LARGE DESKTOP: spotlight pin (two-column layout only exists above 1024px)
  mm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)', () => {
    /* spotlight stacked cards */
    const sCards = $$('.spot-card');
    gsap.set(sCards, { rotate: i => i * 3, y: i => i * 14, scale: i => 1 - i * .04 });
    const spot = gsap.timeline({
      scrollTrigger: {
        trigger: '#spotlight', start: 'top top', end: '+=' + (SPOT.length * 70) + '%', pin: '.spotlight__pin', scrub: 1,
        onUpdate: self => setSpot(Math.min(SPOT.length - 1, Math.floor(self.progress * SPOT.length * .999)))
      }
    });
    sCards.slice(0, -1).forEach((c, i) => {
      spot.to(c, { yPercent: -130, rotate: -18 + i * 9, opacity: 0, duration: 1, ease: 'power2.in' })
        .to(sCards.slice(i + 1), { rotate: (k) => k * 3, y: (k) => k * 14, scale: (k) => 1 - k * .04, duration: .6, ease: 'power2.out' }, '<.3');
    });
    spot.to({}, { duration: .5 });

    return () => { gsap.set(sCards, { clearProps: 'all' }); setSpot(0); };
  });

  // MOBILE: light reveals for the scatter grid
  mm.add('(max-width: 768px)', () => {
    const cards = $$('.s-card', field);
    gsap.set(cards, { clearProps: 'all' });
    if (!reduced) {
      cards.forEach((c, i) => gsap.from(c, { y: 60, rotate: i % 2 ? 6 : -6, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 92%' } }));
    }
  });

  // TABLET + MOBILE: spotlight auto-rotates instead of pinning
  mm.add('(max-width: 1024px)', () => {
    const sCards = $$('.spot-card');
    let i = 0;
    const show = k => { sCards.forEach((c, j) => gsap.to(c, { opacity: j === k ? 1 : 0, scale: j === k ? 1 : .94, duration: .8, ease: 'power2.out' })); setSpot(k); };
    show(0);
    const t = setInterval(() => { i = (i + 1) % sCards.length; show(i); }, 3800);
    return () => clearInterval(t);
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
