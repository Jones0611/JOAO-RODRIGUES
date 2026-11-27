/*
 * Extras do site: Everest, "Corra contra o Joao", projecao de maratona,
 * trajeto GPX e marcador de km no topo. Tudo roda no navegador, sem API externa.
 * Os numeros vem de dados-corrida.json (com valores de reserva abaixo).
 */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const nf = (d) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pad = (n) => String(n).padStart(2, '0');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const SITE_URL = 'https://jones0611.github.io/JOAO-RODRIGUES/';
  const EVEREST_M = 8849;
  const GPX_FILE = 'assets/corrida-33km.gpx';
  const GPX_TRIM_M = 300; // corta o inicio e o fim do trajeto para nao revelar onde voce mora

  const DIST_KM = { '1 km': 1, '5 km': 5, '10 km': 10, 'Meia maratona': 21.0975 };
  const state = {
    elevYear: 8503,
    elevAll: 20795,
    records: { '1 km': '4:08', '5 km': '22:39', '10 km': '47:16', 'Meia maratona': '1:43:26' },
  };

  /* ---------- utilitarios de tempo ---------- */
  function parseTime(text) {
    const parts = String(text).trim().split(':');
    if (parts.length < 2 || parts.length > 3 || !parts.every((p) => /^\d{1,3}$/.test(p))) return NaN;
    const n = parts.map(Number);
    if (parts.length === 2) { if (n[1] > 59) return NaN; return n[0] * 60 + n[1]; }
    if (n[1] > 59 || n[2] > 59 || n[0] > 9) return NaN;
    return n[0] * 3600 + n[1] * 60 + n[2];
  }
  function fmtTime(sec) {
    const s = Math.round(sec);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return h > 0 ? `${h}:${pad(m)}:${pad(r)}` : `${m}:${pad(r)}`;
  }
  const fmtPace = (secPerKm) => { const s = Math.round(secPerKm); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };
  const fmtGap = (km) => (km * 1000 < 1000 ? `${Math.max(1, Math.round(km * 1000))} m` : `${nf(2).format(km)} km`);
  function toast(message) {
    const t = $('#toast'); if (!t) return;
    t.textContent = message; t.classList.add('show');
    clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------- Everest ---------- */
  function mountain(fraction) {
    const id = 'mg' + Math.random().toString(36).slice(2, 8);
    const p = Math.max(0, Math.min(1, fraction));
    return `<svg viewBox="0 0 100 62" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="${p}" stop-color="#d5fa47"/><stop offset="${p}" stop-color="#4d5747"/></linearGradient></defs><polygon points="1,61 28,24 40,36 58,3 99,61" fill="url(#${id})" stroke="#8d9a84" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
  }
  function renderEverest() {
    const ey = state.elevYear / EVEREST_M, ea = state.elevAll / EVEREST_M;
    const yearPct = `${Math.round(ey * 100)}%`;
    const allText = `${nf(2).format(ea)} Everests`;
    const rowYear = $('#mtn-year'), rowAll = $('#mtn-all');
    if (!rowYear || !rowAll) return;
    rowYear.innerHTML = Array.from({ length: Math.max(1, Math.ceil(ey)) }, (_, i) => mountain(ey - i)).join('');
    rowAll.innerHTML = Array.from({ length: Math.max(1, Math.ceil(ea)) }, (_, i) => mountain(ea - i)).join('');
    rowYear.setAttribute('aria-label', `No ano subi ${yearPct} da altura do Everest`);
    rowAll.setAttribute('aria-label', `No historico subi ${allText}`);
    $$('[data-everest="year"]').forEach((n) => { n.textContent = yearPct; });
    $$('[data-everest="year-text"]').forEach((n) => { n.textContent = `${yearPct} do Everest`; });
    $$('[data-everest="all-text"]').forEach((n) => { n.textContent = allText; });
  }

  /* ---------- Projecao de maratona (Riegel) ---------- */
  const riegel = (t0, d0, d1) => t0 * Math.pow(d1 / d0, 1.06);
  function renderMarathon() {
    const card = $('#marathon-card'); if (!card) return;
    const t10 = parseTime(state.records['10 km']), tHalf = parseTime(state.records['Meia maratona']);
    if (!Number.isFinite(t10) || !Number.isFinite(tHalf)) { card.hidden = true; return; }
    const a = riegel(t10, 10, 42.195), b = riegel(tHalf, 21.0975, 42.195);
    const mid = (a + b) / 2;
    const h = Math.floor(mid / 3600), m = Math.round((mid % 3600) / 60);
    $('#marathon-time').textContent = `~${h}h${pad(m === 60 ? 59 : m)}`;
    $('#marathon-detail').textContent = `Entre ${fmtTime(Math.min(a, b))} e ${fmtTime(Math.max(a, b))}, ritmo médio de ${fmtPace(mid / 42.195)} min/km.`;
    card.hidden = false;
  }

  /* ---------- Corra contra o Joao ---------- */
  const duel = { raf: 0, last: null };
  function fillDistances() {
    const select = $('#duel-distance'); if (!select) return;
    const keep = select.value;
    select.replaceChildren();
    Object.keys(DIST_KM).forEach((name) => {
      if (!Number.isFinite(parseTime(state.records[name]))) return;
      const o = document.createElement('option');
      o.value = name; o.textContent = `${name} — João: ${state.records[name]}`;
      select.append(o);
    });
    select.value = keep && DIST_KM[keep] ? keep : (state.records['5 km'] ? '5 km' : select.options[0]?.value);
  }
  function setError(message) {
    const e = $('#duel-error'); if (!e) return;
    e.textContent = message || ''; e.hidden = !message;
  }
  function startDuel(event) {
    event.preventDefault();
    cancelAnimationFrame(duel.raf);
    setError('');
    const name = $('#duel-distance').value;
    const dist = DIST_KM[name];
    const tj = parseTime(state.records[name]);
    const tv = parseTime($('#duel-time').value);
    if (!dist || !Number.isFinite(tj)) { setError('Escolha uma prova.'); return; }
    if (!Number.isFinite(tv) || tv <= 0) { setError('Use o formato mm:ss (ex.: 25:30) ou h:mm:ss (ex.: 1:55:00).'); $('#duel-time').focus(); return; }
    const pace = tv / dist;
    if (pace < 120 || pace > 1200) { setError('Esse tempo parece fora do comum para a prova escolhida. Confira o formato e tente de novo.'); $('#duel-time').focus(); return; }

    const laneV = $('#lane-v'), laneJ = $('#lane-j'), dotV = $('#dot-v'), dotJ = $('#dot-j');
    const lenV = laneV.getTotalLength(), lenJ = laneJ.getTotalLength();
    const place = (T) => {
      const pv = Math.min(T / tv, 1), pj = Math.min(T / tj, 1);
      const a = laneV.getPointAtLength(pv * lenV), b = laneJ.getPointAtLength(pj * lenJ);
      dotV.setAttribute('transform', `translate(${a.x} ${a.y})`);
      dotJ.setAttribute('transform', `translate(${b.x} ${b.y})`);
      $('#clock-v').textContent = fmtTime(Math.min(T, tv));
      $('#clock-j').textContent = fmtTime(Math.min(T, tj));
    };
    const faster = Math.min(tj, tv);
    const RACE_MS = 9000; // o Joao leva 9 s na tela; o resto e proporcional
    $('#duel-result').textContent = '';
    $('#duel-share').hidden = true;

    const finish = () => {
      let headline, detail, gapKm;
      if (tv > tj) {
        gapKm = dist * (1 - tj / tv);
        headline = `João cruzou a chegada com você ${fmtGap(gapKm)} atrás.`;
        detail = `Diferença final: ${fmtTime(tv - tj)}. Para empatar nesta prova você precisaria de ${fmtPace(tj / dist)} min/km (hoje: ${fmtPace(tv / dist)} min/km).`;
      } else if (tv < tj) {
        gapKm = dist * (1 - tv / tj);
        headline = `Você venceu! Quando cruzou a chegada, o João estava ${fmtGap(gapKm)} atrás.`;
        detail = `Você foi ${fmtTime(tj - tv)} mais rápido (${fmtPace(tv / dist)} min/km contra ${fmtPace(tj / dist)} min/km).`;
      } else {
        headline = 'Empate! Vocês cruzaram a chegada juntos.';
        detail = `Os dois com ${fmtPace(tj / dist)} min/km.`;
      }
      const box = $('#duel-result');
      box.replaceChildren();
      const strong = document.createElement('strong'); strong.textContent = headline;
      box.append(strong, document.createTextNode(detail));
      duel.last = `Corri contra o João Rodrigues nos ${name}: ${fmtTime(tv)} contra ${fmtTime(tj)}. ${headline} Tente você: ${SITE_URL}#desafio`;
      $('#duel-share').hidden = false;
    };

    if (reduce.matches) { place(faster); finish(); return; }
    const start = performance.now();
    place(0);
    const frame = (now) => {
      const T = Math.min(((now - start) / RACE_MS) * tj, faster);
      place(T);
      if (T < faster) duel.raf = requestAnimationFrame(frame); else finish();
    };
    duel.raf = requestAnimationFrame(frame);
  }
  async function shareDuel() {
    if (!duel.last) return;
    try {
      if (navigator.share) { await navigator.share({ text: duel.last }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(duel.last); toast('Resultado copiado. Manda pra quem topa o desafio!'); }
    catch (e) { toast('Não consegui copiar. Selecione o texto do resultado e copie manualmente.'); }
  }
  function initDuel() {
    const form = $('#duel-form'); if (!form) return;
    fillDistances();
    form.addEventListener('submit', startDuel);
    $('#duel-share').addEventListener('click', shareDuel);
    const a = $('#lane-v').getPointAtLength(0), b = $('#lane-j').getPointAtLength(0);
    $('#dot-v').setAttribute('transform', `translate(${a.x} ${a.y})`);
    $('#dot-j').setAttribute('transform', `translate(${b.x} ${b.y})`);
  }

  /* ---------- Trajeto GPX (opcional) ---------- */
  const hav = (a, b) => {
    const R = 6371000, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  };
  async function initRoute() {
    const box = $('#route-box'); if (!box) return;
    let xml;
    try {
      const res = await fetch(GPX_FILE, { cache: 'no-store' });
      if (!res.ok) return;
      xml = await res.text();
    } catch (e) { return; }
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) return;
    let pts = Array.from(doc.getElementsByTagName('trkpt')).map((n) => ({ lat: Number(n.getAttribute('lat')), lon: Number(n.getAttribute('lon')) }))
      .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lon));
    if (pts.length < 20) return;
    // distancia acumulada e corte de privacidade no inicio/fim
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + hav(pts[i - 1], pts[i]));
    const total = cum[cum.length - 1];
    if (total > GPX_TRIM_M * 4) pts = pts.filter((_, i) => cum[i] >= GPX_TRIM_M && cum[i] <= total - GPX_TRIM_M);
    if (pts.length < 20) return;
    const step = Math.max(1, Math.floor(pts.length / 500));
    pts = pts.filter((_, i) => i % step === 0);
    const lat0 = pts.reduce((s, p) => s + p.lat, 0) / pts.length, k = Math.cos(lat0 * Math.PI / 180);
    const xy = pts.map((p) => ({ x: p.lon * k, y: -p.lat }));
    const minX = Math.min(...xy.map((p) => p.x)), maxX = Math.max(...xy.map((p) => p.x));
    const minY = Math.min(...xy.map((p) => p.y)), maxY = Math.max(...xy.map((p) => p.y));
    const W = 400, H = 220, PAD = 16;
    const sc = Math.min((W - 2 * PAD) / ((maxX - minX) || 1), (H - 2 * PAD) / ((maxY - minY) || 1));
    const ox = (W - (maxX - minX) * sc) / 2, oy = (H - (maxY - minY) * sc) / 2;
    const d = xy.map((p, i) => `${i ? 'L' : 'M'}${((p.x - minX) * sc + ox).toFixed(1)} ${((p.y - minY) * sc + oy).toFixed(1)}`).join('');
    const base = $('#route-base'), line = $('#route-line'), dot = $('#route-dot');
    base.setAttribute('d', d); line.setAttribute('d', d);
    box.hidden = false;
    const len = line.getTotalLength();
    let raf = 0;
    const play = () => {
      cancelAnimationFrame(raf);
      line.style.strokeDasharray = `${len}`;
      if (reduce.matches) { line.style.strokeDashoffset = '0'; const e = line.getPointAtLength(len); dot.setAttribute('cx', e.x); dot.setAttribute('cy', e.y); return; }
      const t0 = performance.now(), DUR = 6000;
      const frame = (now) => {
        const p = Math.min((now - t0) / DUR, 1);
        line.style.strokeDashoffset = String(len * (1 - p));
        const pt = line.getPointAtLength(len * p);
        dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
        if (p < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };
    $('#route-replay').addEventListener('click', play);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.4 });
      io.observe(box);
    } else play();
  }

  /* ---------- Marcador de km no topo ---------- */
  function initRunMarker() {
    const marker = $('#run-marker'), label = $('#run-km'); if (!marker) return;
    let queued = false;
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const p = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
      marker.style.left = `${p * 100}%`;
      label.textContent = `${nf(1).format(p * 42.195)} km`;
      queued = false;
    };
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* ---------- Dados ---------- */
  async function loadData() {
    try {
      const res = await fetch('./dados-corrida.json', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data.ano_atual && Number.isFinite(data.ano_atual.elevacao_m)) state.elevYear = data.ano_atual.elevacao_m;
      if (data.historico && Number.isFinite(data.historico.elevacao_m)) state.elevAll = data.historico.elevacao_m;
      if (Array.isArray(data.recordes)) data.recordes.forEach((r) => {
        if (r && typeof r.distancia === 'string' && DIST_KM[r.distancia] && Number.isFinite(parseTime(r.tempo))) state.records[r.distancia] = r.tempo;
      });
    } catch (e) { /* mantem os valores de reserva */ }
  }

  renderEverest(); renderMarathon(); initDuel(); initRunMarker();
  loadData().then(() => { renderEverest(); renderMarathon(); fillDistances(); });
  initRoute();
})();
