(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const dlg = $('#gallery'), cardsEl = $('#cards'), catsEl = $('#categories'),
    search = $('#search'), countEl = $('#count'), autoBtn = $('#autoplay'),
    announceEl = $('#announce'), tabs = [...document.querySelectorAll('.tabs [role=tab]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOOP = 4, STILL = 2.2;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const data = () => ({ motion: window.MOTION_CARDS || [], style: window.STYLE_CARDS || [] });

  const state = { tab: 'motion', cat: '전체', q: '', userPaused: reduced };

  // ---- 시계: 일시정지해도 시간 유지 ----
  const clock = { frozen: reduced ? STILL : 0, since: null };
  const now = () => performance.now();
  const getT = () => (clock.since == null ? clock.frozen : clock.frozen + (now() - clock.since) / 1000);
  const running = () => !state.userPaused && !document.hidden && dlg.open;
  function syncClock() {
    const run = running();
    if (run && clock.since == null) clock.since = now();
    else if (!run && clock.since != null) { clock.frozen = getT(); clock.since = null; }
    if (run) startLoop(); else { stopLoop(); drawAll(); }
    autoBtn.setAttribute('aria-pressed', String(!state.userPaused));
    autoBtn.textContent = state.userPaused ? '▶　일시정지됨' : 'Ⅱ　자동재생 중';
  }

  // ---- 그리기 ----
  let entries = [], observer = null, raf = 0;
  const visible = new Set();
  function drawOne(e) {
    if (!e.canvas || typeof window.drawMotion !== 'function') return;
    try { window.drawMotion(e.canvas, e.card, getT() % LOOP); } catch (err) { console.error(err); }
  }
  function drawAll() { entries.forEach((e) => visible.has(e.canvas) && drawOne(e)); }
  function frame() {
    raf = 0;
    if (!running()) return;
    drawAll();
    raf = requestAnimationFrame(frame);
  }
  function startLoop() { if (!raf) raf = requestAnimationFrame(frame); }
  function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  function cleanup() {
    if (observer) observer.disconnect();
    observer = null; visible.clear(); entries = []; stopLoop();
  }

  // ---- 목록 ----
  const list = () => data()[state.tab];
  function filtered() {
    const q = state.q.trim().toLowerCase();
    return list().filter((c) => (state.cat === '전체' || c.group === state.cat) &&
      (!q || [c.name, c.prompt, c.desc, c.group].join(' ').toLowerCase().includes(q)));
  }
  function renderCats() {
    const all = list(), groups = [...new Set(all.map((c) => c.group))];
    if (state.cat !== '전체' && !groups.includes(state.cat)) state.cat = '전체';
    const btn = (name, n) => `<button type="button" data-cat="${esc(name)}" class="${name === state.cat ? 'active' : ''}" aria-pressed="${name === state.cat}">${esc(name)}<small>${n}</small></button>`;
    catsEl.innerHTML = '<div class="nav-title">분류</div>' + btn('전체', all.length) +
      groups.map((g) => btn(g, all.filter((c) => c.group === g).length)).join('');
  }
  const promptHTML = (p) => esc(p).replace(/\(([^()]*)\)/g, '(<mark>$1</mark>)');
  const copyIcon = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="1.5"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg>';
  function cardHTML(c, i) {
    const id = `d-${state.tab}-${i}`;
    const params = (c.params || []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
    return `<article class="card" data-i="${i}"><div class="stage"></div><div class="card-body">
      <div class="name-row"><h2>${esc(c.name)}</h2><button type="button" class="details-toggle" aria-expanded="false" aria-controls="${id}">상세설명<span class="arrow" aria-hidden="true">▼</span></button></div>
      <div class="prompt"><span>${promptHTML(c.prompt)}</span> <button type="button" class="copy" aria-label="${esc(c.name)} 예문 복사">${copyIcon}복사</button></div>
      <div class="details" id="${id}" hidden><p>${esc(c.desc)}</p>${params ? `<dl>${params}</dl>` : ''}</div></div></article>`;
  }
  function render() {
    cleanup();
    renderCats();
    const items = filtered();
    countEl.textContent = `${items.length}개 결과`;
    cardsEl.setAttribute('aria-labelledby', `${state.tab}-tab`);
    cardsEl.innerHTML = items.length ? items.map(cardHTML).join('') : '<div class="empty">조건에 맞는 항목이 없습니다.</div>';
    observer = new IntersectionObserver((list) => {
      list.forEach((o) => {
        if (o.isIntersecting) { visible.add(o.target); const e = entries.find((x) => x.canvas === o.target); if (e) drawOne(e); }
        else visible.delete(o.target);
      });
    }, { root: cardsEl, rootMargin: '80px' });
    entries = [];
    [...cardsEl.querySelectorAll('.card')].forEach((el) => {
      const card = items[+el.dataset.i], stage = el.querySelector('.stage');
      if (card.type === 'style' || state.tab === 'style') {
        let svg = '';
        try { svg = typeof window.renderStyle === 'function' ? window.renderStyle(card) : ''; } catch (err) { console.error(err); }
        stage.innerHTML = svg;
      } else {
        const canvas = document.createElement('canvas');
        canvas.width = 640; canvas.height = 360;
        canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', `${card.name} 미리보기`);
        stage.appendChild(canvas);
        entries.push({ canvas, card });
        observer.observe(canvas);
      }
    });
    if (running()) startLoop();
  }

  // ---- 복사 ----
  let toastTimer = 0;
  function announce(msg) {
    announceEl.textContent = msg; announceEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => announceEl.classList.remove('show'), 2200);
  }
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    dlg.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  async function copy(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); announce('예문을 복사했습니다.'); return; }
    } catch (e) { /* 아래 대체 방식 */ }
    if (legacyCopy(text)) announce('예문을 복사했습니다.');
    else announce('복사하지 못했습니다. 예문을 직접 선택해 Ctrl+C로 복사해 주세요.');
  }

  // ---- 이벤트 ----
  cardsEl.addEventListener('click', (ev) => {
    const card = ev.target.closest('.card');
    if (!card) return;
    const tg = ev.target.closest('.details-toggle');
    if (tg) {
      const open = tg.getAttribute('aria-expanded') !== 'true';
      cardsEl.querySelectorAll('.details').forEach(x=>x.hidden=true);
      cardsEl.querySelectorAll('.details-toggle').forEach(x=>x.setAttribute('aria-expanded','false'));
      tg.setAttribute('aria-expanded', String(open));
      const panel=document.getElementById(tg.getAttribute('aria-controls'));panel.hidden=!open;
      if(open&&!panel.querySelector('.full-prompt')){const p=document.createElement('p');p.className='full-prompt';p.textContent=filtered()[+card.dataset.i].prompt;panel.appendChild(p);}
      return;
    }
    if (ev.target.closest('.copy')) {
      const c = filtered()[+card.dataset.i];
      if (c) copy(c.prompt);
    }
  });
  catsEl.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-cat]');
    if (!b) return;
    state.cat = b.dataset.cat; render();
    const nb = catsEl.querySelector('.active'); if (nb) nb.focus();
  });
  search.addEventListener('input', () => { state.q = search.value; render(); });
  function selectTab(t, focus) {
    state.tab = t; state.cat = '전체';
    tabs.forEach((b) => { const on = b.dataset.tab === t; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    render();
  }
  tabs.forEach((b) => b.addEventListener('click', () => selectTab(b.dataset.tab)));
  $('.tabs').addEventListener('keydown', (ev) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let n = -1;
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') n = (i + 1) % tabs.length;
    else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
    else if (ev.key === 'Home') n = 0;
    else if (ev.key === 'End') n = tabs.length - 1;
    if (n < 0) return;
    ev.preventDefault(); selectTab(tabs[n].dataset.tab, true);
  });
  autoBtn.addEventListener('click', () => { state.userPaused = !state.userPaused; syncClock(); });
  document.addEventListener('visibilitychange', syncClock);
  dlg.addEventListener('close', syncClock);
  dlg.addEventListener('cancel', (ev) => {
    if (cardsEl.querySelector('.details:not([hidden])')) {
      ev.preventDefault();
      cardsEl.querySelectorAll('.details').forEach(x => x.hidden = true);
      cardsEl.querySelectorAll('.details-toggle').forEach(x => x.setAttribute('aria-expanded', 'false'));
    } else setTimeout(syncClock, 0);
  });
  dlg.querySelector('.close').addEventListener('click', () => dlg.close());
  $('#reopen').addEventListener('click', () => { if (!dlg.open) dlg.showModal(); syncClock(); });

  tabs.forEach((b) => { b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1; });
  render();
  if (!dlg.open) dlg.showModal();
  syncClock();
})();
