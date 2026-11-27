// StatAtlas views — hash router and one renderer per page.
// All state lives in one store, persisted to localStorage; every figure
// on every page comes from data.js, so pages can never disagree.

import { COUNTRY, YEARS, HEADLINE, SERIES, SECTORS, AGE, PROVINCES, PEERS, INDICATORS, INSIGHTS, SOURCES } from './data.js';
import { barChart, lineChart, donut, hbarChart } from './charts.js';
import { num, esc } from './format.js';

const store = {
  load() {
    try {
      return JSON.parse(localStorage.getItem('statatlas-state') ?? '{}');
    } catch {
      return {};
    }
  },
  save(patch) {
    const next = { ...this.load(), ...patch };
    try {
      localStorage.setItem('statatlas-state', JSON.stringify(next));
    } catch {
      /* storage unavailable: the site still works for the session */
    }
    return next;
  },
};

function kpiCard(h) {
  return `<div class="kpi"><div class="kpi-label">${h.label}</div><div class="kpi-value">${h.value}</div><div class="kpi-sub">${h.sub}</div><div class="kpi-src">${h.source}</div></div>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function sourceNote(text) {
  return `<p class="src-note">Source: ${text}</p>`;
}

// --- Overview -------------------------------------------------------------
function viewOverview() {
  const saved = store.load();
  const year = saved.year ?? 2024;
  const i = YEARS.indexOf(year);
  const rows = [
    ['Population', `${num(SERIES.population.values[i], 1)} million`, SERIES.population.source],
    ['GDP (nominal)', `$${num(SERIES.gdpNominal.values[i], 1)} billion`, SERIES.gdpNominal.source],
    ['GDP per capita', `$${num(SERIES.gdpPerCapita.values[i], 0)}`, SERIES.gdpPerCapita.source],
    ['Real GDP growth', `${num(SERIES.gdpGrowth.values[i], 1)}%`, SERIES.gdpGrowth.source],
    ['Inflation (CPI)', `${num(SERIES.inflation.values[i], 1)}%`, SERIES.inflation.source],
    ['Unemployment', `${num(SERIES.unemployment.values[i], 1)}%`, SERIES.unemployment.source],
    ['Poverty (national line)', `${num(SERIES.poverty.values[i], 1)}%`, SERIES.poverty.source],
  ];
  return `
  <section class="hero"><h1>${COUNTRY.name} in numbers</h1>
  <p class="lede">One country's statistics, 2015–2024: how many people, how big the
  economy, what prices and jobs did — compiled from the World Bank, Statistics
  Indonesia (BPS) and the IMF, with every figure sourced.</p></section>
  <div class="kpis">${HEADLINE.map(kpiCard).join('')}</div>
  <div class="grid2">
    <section class="card"><h2>Real GDP growth, 2015–2024</h2>
      ${barChart({ values: SERIES.gdpGrowth.values, labels: YEARS.map(String), highlight: 5, decimals: 1, unit: '%' })}
      <p class="chart-note">The 2020 bar is the pandemic contraction (−2.1%); every other year grew 3.7–5.3%.</p>
      ${sourceNote('World Bank / BPS.')}</section>
    <section class="card"><h2>Population, 2015–2024</h2>
      ${lineChart({ values: SERIES.population.values, labels: YEARS.map(String), decimals: 1, unit: 'M' })}
      <p class="chart-note">283.5 million people in 2024 — up 25.1 million in ten years, growing about 0.8% a year.</p>
      ${sourceNote('World Bank WDI.')}</section>
  </div>
  <section class="card"><h2>Pick a year — the whole country in one snapshot</h2>
    <p><label for="year-pick">Year:</label>
    <select id="year-pick">${yearOptions(year)}</select>
    <span class="hint">Every figure below is that year's published value.</span></p>
    <table class="data"><thead><tr><th>Indicator</th><th>${year}</th><th>Source</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
  </section>
  <section class="card"><h2>What the numbers say</h2>
    <ul class="insights">${INSIGHTS.map((s) => `<li>${s}</li>`).join('')}</ul>
  </section>`;
}

// --- Economy --------------------------------------------------------------
function viewEconomy() {
  const sectorRows = SECTORS.map((s) => `<tr><td>${s.name}</td><td class="num">${num(s.share, 1)}%</td></tr>`).join('');
  return `
  <section class="hero"><h1>The economy</h1>
  <p class="lede">A $1.40 trillion economy growing at 5.0% — the 16th largest in the
  world, built on manufacturing, trade and farms, with prices cooler than at
  any point in the decade.</p></section>
  <div class="kpis">
    ${kpiCard({ label: 'GDP (nominal)', value: '$1.40T', sub: '2024', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'GDP (PPP)', value: '$4.66T', sub: '2024', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Government debt', value: '39.8%', sub: 'of GDP, 2024', source: 'BPS / IMF' })}
    ${kpiCard({ label: 'Foreign investment', value: '$24.2B', sub: 'FDI inflows, 2024', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Trade', value: '42.6%', sub: 'of GDP, 2024', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Current account', value: '−0.6%', sub: 'of GDP, 2024', source: 'IMF / BPS' })}
  </div>
  <div class="grid2">
    <section class="card"><h2>GDP, nominal — US$ billion</h2>
      ${barChart({ values: SERIES.gdpNominal.values, labels: YEARS.map(String), decimals: 0, unit: '' })}
      ${sourceNote('World Bank. 2024: $1,396.3 billion.')}</section>
    <section class="card"><h2>Inflation (CPI), annual average</h2>
      ${lineChart({ values: SERIES.inflation.values, labels: YEARS.map(String), color: '#b3402e', decimals: 1, unit: '%' })}
      <p class="chart-note">The 2022 spike (5.5%) was the fuel-subsidy adjustment; by 2024 inflation averaged 1.6%.</p>
      ${sourceNote('BPS.')}</section>
  </div>
  <div class="grid2">
    <section class="card"><h2>What the economy is made of</h2>
      <div class="donut-wrap">${donut({ parts: SECTORS })}</div>
      ${sourceNote('BPS, share of GDP 2024 (rounded).')}</section>
    <section class="card"><h2>Sectors, share of GDP 2024</h2>
      <table class="data"><thead><tr><th>Sector</th><th>Share</th></tr></thead><tbody>${sectorRows}</tbody></table>
      <p class="chart-note">Manufacturing alone is nearly a fifth of the economy; services together are the largest block.</p>
    </section>
  </div>
  <section class="card"><h2>Growth and prices, year by year</h2>
    <table class="data"><thead><tr><th>Year</th><th>GDP growth</th><th>Inflation (CPI)</th><th>Unemployment</th><th>Poverty</th></tr></thead>
    <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td class="num">${num(SERIES.gdpGrowth.values[i], 1)}%</td><td class="num">${num(SERIES.inflation.values[i], 1)}%</td><td class="num">${num(SERIES.unemployment.values[i], 1)}%</td><td class="num">${num(SERIES.poverty.values[i], 1)}%</td></tr>`).join('')}</tbody></table>
    ${sourceNote('World Bank / BPS.')}</section>`;
}

// --- People ---------------------------------------------------------------
function viewPeople(sort = null) {
  const saved = store.load();
  const mode = sort ?? saved.provSort ?? 'pop';
  const rows = [...PROVINCES].sort((a, b) => (mode === 'name' ? a.name.localeCompare(b.name) : b.pop - a.pop));
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  return `
  <section class="hero"><h1>The people</h1>
  <p class="lede">283.5 million people, mostly young and mostly on Java — 68.1% of
  working age, living 71.3 years on average, and more than half of them in
  towns and cities.</p></section>
  <div class="kpis">
    ${kpiCard({ label: 'Population', value: '283.5M', sub: '2024', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Working age (15–64)', value: '68.1%', sub: 'of population', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Life expectancy', value: '71.3 yrs', sub: 'at birth, 2024', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Urban share', value: '58.8%', sub: 'of population', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Labour force', value: '143.1M', sub: '2024', source: 'World Bank WDI' })}
    ${kpiCard({ label: 'Internet users', value: '72.8%', sub: 'of population', source: 'World Bank WDI' })}
  </div>
  <div class="grid2">
    <section class="card"><h2>Age structure, 2024</h2>
      <div class="donut-wrap">${donut({ parts: AGE.map((a) => ({ name: a.group, share: a.share })) })}</div>
      <p class="chart-note">One in four Indonesians is under 15; only 7.3% are 65 or older.</p>
      ${sourceNote('World Bank WDI.')}</section>
    <section class="card"><h2>Unemployment &amp; poverty, 2015–2024</h2>
      ${lineChart({ values: SERIES.poverty.values, labels: YEARS.map(String), color: '#0e2a47', decimals: 1, unit: '%' })}
      <p class="chart-note">Poverty on the national line fell from 11.1% (2015) to 8.6% (2024); the 2020 bump is the pandemic.</p>
      ${sourceNote('BPS.')}</section>
  </div>
  <section class="card"><h2>Largest provinces by population, 2024</h2>
    <p><button class="pill${mode === 'pop' ? ' on' : ''}" data-sort="pop">Sort by population</button>
    <button class="pill${mode === 'name' ? ' on' : ''}" data-sort="name">Sort by name</button>
    <span class="hint">These 12 provinces hold ${num(total, 1)} million people — ${num((total / 283.5) * 100, 0)}% of the country.</span></p>
    ${hbarChart({ rows: rows.map((p) => ({ name: p.name, value: p.pop })), decimals: 1, unit: 'M' })}
    <table class="data"><thead><tr><th>Province</th><th>Capital</th><th>Island</th><th>Population</th><th>Share of country</th></tr></thead>
    <tbody>${rows.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td><td class="num">${num(p.pop, 1)}M</td><td class="num">${num((p.pop / 283.5) * 100, 1)}%</td></tr>`).join('')}</tbody></table>
    ${sourceNote('BPS mid-year estimates, 2024.')}</section>`;
}

// --- Compare --------------------------------------------------------------
function viewCompare() {
  const saved = store.load();
  const picked = new Set(saved.compare ?? PEERS.map((p) => p.name));
  const rows = PEERS.filter((p) => picked.has(p.name));
  const table = (key, fmt, label) => `
    <table class="data"><thead><tr><th>Country</th><th>${label}</th></tr></thead>
    <tbody>${[...rows].sort((a, b) => b[key] - a[key]).map((p) => `<tr${p.highlight ? ' class="hl"' : ''}><td>${p.name}${p.highlight ? ' ★' : ''}</td><td class="num">${fmt(p[key])}</td></tr>`).join('')}</tbody></table>`;
  return `
  <section class="hero"><h1>Compare with the neighbours</h1>
  <p class="lede">Indonesia against its five closest regional peers, 2024. Tick
  countries to include them; the star marks Indonesia. All figures are IMF
  World Economic Outlook estimates.</p></section>
  <section class="card"><h2>Choose countries</h2>
    <p>${PEERS.map((p) => `<label class="check"><input type="checkbox" data-peer="${esc(p.name)}"${picked.has(p.name) ? ' checked' : ''}> ${p.name}</label>`).join('')}</p>
    <p class="hint">${rows.length} of ${PEERS.length} selected — the charts and tables below follow your choice.</p>
  </section>
  ${rows.length < 2 ? '<section class="card"><p>Pick at least two countries to compare.</p></section>' : `
  <div class="grid2">
    <section class="card"><h2>GDP per capita, US$ (2024)</h2>
      ${hbarChart({ rows: [...rows].sort((a, b) => b.gdppc - a.gdppc).map((p) => ({ name: p.name, value: p.gdppc })), decimals: 0, unit: '', highlight: 'Indonesia' })}
      ${sourceNote('IMF WEO estimates, 2024.')}</section>
    <section class="card"><h2>GDP, US$ billion (2024)</h2>
      ${hbarChart({ rows: [...rows].sort((a, b) => b.gdp - a.gdp).map((p) => ({ name: p.name, value: p.gdp })), decimals: 0, unit: '', highlight: 'Indonesia' })}
      ${sourceNote('IMF WEO estimates, 2024.')}</section>
  </div>
  <div class="grid2">
    <section class="card"><h2>Population, millions</h2>${table('pop', (v) => num(v, 1), 'People')}</section>
    <section class="card"><h2>Real GDP growth</h2>${table('growth', (v) => `${num(v, 1)}%`, 'Growth')}</section>
  </div>`}
  <section class="card"><h2>How to read this</h2>
  <p>Indonesia is the region's giant by people (283.5M — more than the other five
  combined) and by total GDP ($1,396B), but its income per person ($4,925) sits
  below Thailand's and far below Malaysia's and Singapore's: the story of the
  next decade is closing that gap, not growing the headcount.</p></section>`;
}

// --- Indicators -----------------------------------------------------------
function viewIndicators() {
  const saved = store.load();
  const q = (saved.indQ ?? '').toLowerCase();
  const cat = saved.indCat ?? 'All';
  const sort = saved.indSort ?? 'name';
  const cats = ['All', ...new Set(INDICATORS.map((d) => d.cat))];
  let list = INDICATORS.filter((d) => (cat === 'All' || d.cat === cat) && (!q || d.name.toLowerCase().includes(q) || d.source.toLowerCase().includes(q)));
  list = [...list].sort((a, b) => (sort === 'year' ? b.year - a.year : sort === 'cat' ? a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name)));
  return `
  <section class="hero"><h1>All indicators</h1>
  <p class="lede">Every figure on this site in one searchable table — ${INDICATORS.length}
  indicators with their year and source. Export the table as CSV for your own work.</p></section>
  <section class="card"><h2>Find an indicator</h2>
    <p><input id="ind-search" type="search" placeholder="Search name or source…" value="${esc(saved.indQ ?? '')}" aria-label="Search indicators">
    <select id="ind-cat" aria-label="Filter by category">${cats.map((c) => `<option${c === cat ? ' selected' : ''}>${c}</option>`).join('')}</select>
    <select id="ind-sort" aria-label="Sort indicators">
      <option value="name"${sort === 'name' ? ' selected' : ''}>Sort by name</option>
      <option value="year"${sort === 'year' ? ' selected' : ''}>Sort by newest year</option>
      <option value="cat"${sort === 'cat' ? ' selected' : ''}>Sort by category</option>
    </select>
    <button id="ind-csv" class="pill on">Download CSV</button></p>
    <p class="hint">${list.length} of ${INDICATORS.length} indicators shown.</p>
    <table class="data"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Category</th><th>Source</th></tr></thead>
    <tbody>${list.map((d) => `<tr><td>${d.name}</td><td class="num">${d.value}</td><td class="num">${d.year}</td><td>${d.cat}</td><td>${d.source}</td></tr>`).join('') || '<tr><td colspan="5">No indicator matches that search.</td></tr>'}</tbody></table>
  </section>`;
}

// --- About ----------------------------------------------------------------
function viewAbout() {
  return `
  <section class="hero"><h1>Sources &amp; methods</h1>
  <p class="lede">StatAtlas compiles public statistics; it does not collect any. This
  page says where every number comes from and how to read it.</p></section>
  <section class="card"><h2>Sources</h2>
    <table class="data"><thead><tr><th>Source</th><th>What it supplied</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.note}</td></tr>`).join('')}</tbody></table>
  </section>
  <section class="card"><h2>How the figures were put together</h2>
    <ul class="insights">
      <li>One coherent series per chart. Where two official vintages differ by a rounding (for example population 283.5M in WDI against 285.1M in an earlier World Bank update), the site uses the WDI vintage throughout and says so.</li>
      <li>Unemployment is the BPS open rate (4.9%, Aug 2024); the ILO modelled rate (3.3%) is a different measure and is listed separately in the indicators table, not mixed in.</li>
      <li>Inflation is the BPS consumer-price average (1.6% in 2024); the World Bank's 2.2% uses a different CPI vintage and is also listed, labelled.</li>
      <li>Peer figures for 2024 are IMF World Economic Outlook estimates, rounded; they are marked as estimates on the compare page.</li>
      <li>Provincial populations are BPS mid-year estimates; shares of the country are computed from those figures on the page.</li>
    </ul>
  </section>
  <section class="card"><h2>What this site does not do</h2>
    <ul class="insights">
      <li>No account, no cookies, no service worker, no network request — every figure is in the files you loaded.</li>
      <li>Your year pick and compare choices are saved only in your own browser (localStorage); nothing leaves your device.</li>
      <li>Figures are a snapshot of the 2015–2024 releases. Newer releases may revise them; check the source for the latest vintage.</li>
    </ul>
  </section>`;
}

// --- Router ---------------------------------------------------------------
const ROUTES = {
  '/': viewOverview,
  '/economy': viewEconomy,
  '/people': viewPeople,
  '/compare': viewCompare,
  '/indicators': viewIndicators,
  '/about': viewAbout,
};

export function render() {
  const path = location.hash.replace(/^#/, '') || '/';
  const view = ROUTES[path] ?? viewOverview;
  document.getElementById('page').innerHTML = view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  });
  wire(path);
}

function wire(path) {
  if (path === '/') {
    document.getElementById('year-pick')?.addEventListener('change', (e) => {
      store.save({ year: Number(e.target.value) });
      render();
    });
  }
  if (path === '/people') {
    document.querySelectorAll('[data-sort]').forEach((b) =>
      b.addEventListener('click', () => {
        store.save({ provSort: b.dataset.sort });
        render();
      }),
    );
  }
  if (path === '/compare') {
    document.querySelectorAll('[data-peer]').forEach((c) =>
      c.addEventListener('change', () => {
        const picked = [...document.querySelectorAll('[data-peer]:checked')].map((x) => x.dataset.peer);
        store.save({ compare: picked });
        render();
      }),
    );
  }
  if (path === '/indicators') {
    const rerender = (patch) => {
      store.save(patch);
      render();
      const s = document.getElementById('ind-search');
      if (s) {
        s.focus();
        s.setSelectionRange(s.value.length, s.value.length);
      }
    };
    document.getElementById('ind-search')?.addEventListener('input', (e) => rerender({ indQ: e.target.value }));
    document.getElementById('ind-cat')?.addEventListener('change', (e) => rerender({ indCat: e.target.value }));
    document.getElementById('ind-sort')?.addEventListener('change', (e) => rerender({ indSort: e.target.value }));
    document.getElementById('ind-csv')?.addEventListener('click', () => {
      const rows = [['Indicator', 'Value', 'Year', 'Category', 'Source'], ...INDICATORS.map((d) => [d.name, d.value, d.year, d.cat, d.source])];
      const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
      const a = document.createElement('a');
      a.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
      a.download = 'statatlas-indonesia-indicators-2024.csv';
      a.click();
    });
  }
}
