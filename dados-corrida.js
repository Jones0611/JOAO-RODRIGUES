/*
 * Public athlete-curated stats only. This file never contacts the Strava API.
 * Edit dados-corrida.json in the GitHub repository to update the numbers.
 */
(() => {
  'use strict';
  const fmt1 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fmt0 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
  const el = (id) => document.getElementById(id);
  const text = (selector, value) => document.querySelectorAll(selector).forEach((node) => { node.textContent = value; });
  const validNumber = (n) => typeof n === 'number' && Number.isFinite(n) && n >= 0;
  const safeString = (s, fallback='') => typeof s === 'string' && s.length <= 150 ? s : fallback;
  const fmt = (value, digits=0) => (digits ? fmt1 : fmt0).format(value);

  async function load() {
    const response = await fetch('./dados-corrida.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Arquivo de estatisticas indisponivel');
    const data = await response.json();
    const yearly = data.ano_atual, all = data.historico, feature = data.destaque;
    if (!yearly || !all || !feature || !Number.isInteger(data.ano)) throw new Error('Dados incompletos');
    for (const obj of [yearly, all]) {
      if (!validNumber(obj.atividades) || !validNumber(obj.distancia_km) || !validNumber(obj.elevacao_m)) throw new Error('Numeros invalidos');
    }
    text('[data-year]', String(data.ano));
    text('#stats-reference', safeString(data.referencia, 'Dados informados pelo atleta'));
    const values = {
      'year.distance_km': fmt(yearly.distancia_km, 1),
      'year.atividades': fmt(yearly.atividades),
      'year.tempo': safeString(yearly.tempo),
      'year.elevacao_m': fmt(yearly.elevacao_m),
      'all.distance_km': fmt(all.distancia_km, 1),
      'all.atividades': fmt(all.atividades),
      'all.tempo': safeString(all.tempo),
      'all.elevacao_m': fmt(all.elevacao_m),
      'highlight.distance_km': validNumber(feature.distancia_km) ? fmt(feature.distancia_km, 1) : '--',
      'highlight.ritmo': safeString(feature.ritmo, '--') + ' /km',
      'highlight.tempo': safeString(feature.tempo, '--'),
      'highlight.elevacao_m': validNumber(feature.elevacao_m) ? fmt(feature.elevacao_m)+' m' : '--',
    };
    if (all.distancia_km > 0 && yearly.distancia_km <= all.distancia_km) {
      const percent = (yearly.distancia_km / all.distancia_km) * 100;
      values.share = fmt(percent, 1) + '%';
      const bar = el('year-bar-fill');
      if (bar) bar.style.width = `${Math.min(100, percent)}%`;
      el('year-bar')?.setAttribute('aria-label', `No ano de ${data.ano}: ${fmt(percent, 1)}% da quilometragem do historico`);
    }
    for (const [key, value] of Object.entries(values)) text(`[data-stat="${key}"]`, value);
    if (Array.isArray(data.recordes) && data.recordes.length <= 40) {
      const list = el('records-list');
      const fragment = document.createDocumentFragment();
      const accepted = new Map();
      data.recordes.forEach((record) => {
        const distance = safeString(record.distancia);
        const time = safeString(record.tempo);
        if (!distance || !time) return;
        accepted.set(distance, time);
        const li = document.createElement('li');
        const label = document.createElement('span');
        const strong = document.createElement('strong');
        label.textContent = distance;
        strong.textContent = time;
        li.append(label, strong);
        fragment.append(li);
      });
      list?.replaceChildren(fragment);
      if (accepted.has('5 km')) el('pr-5k').textContent = accepted.get('5 km');
      if (accepted.has('10 km')) el('pr-10k').textContent = accepted.get('10 km');
      if (accepted.has('Meia maratona')) el('pr-half').textContent = accepted.get('Meia maratona');
    }
  }
  load().catch((error) => {
    // Static, athlete-provided baseline remains visible when the JSON cannot be fetched.
    console.warn('Estatisticas: exibindo valores de referencia do HTML.', error.message);
  });
})();
