import { DEALS, CHECKED_LABEL, SOURCES_NOTE } from './data.js';

const $ = (id) => document.getElementById(id);
const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pct = (d) => Math.round((1 - d.sale / d.usual) * 100);
const VERDICT_RANK = { 'NEW LOW': 0, 'STRONG': 1, 'ROUTINE': 2, 'INFLATED': 3 };
const VCLASS = { 'NEW LOW': 'v-new', 'STRONG': 'v-strong', 'ROUTINE': 'v-routine', 'INFLATED': 'v-inflated' };
const SCLASS = { 'NEW LOW': 's-new', 'STRONG': 's-strong', 'ROUTINE': 's-routine', 'INFLATED': 's-inflated' };

const state = { q: '', cat: '', store: '', verdict: '', sort: 'verdict', mindisc: 0 };
// Shareable filtered views: ?q=&cat=&store=&verdict=&sort=&mindisc= set the initial state.
const params = new URLSearchParams(location.search);
for (const k of ['q', 'cat', 'store', 'verdict', 'sort']) if (params.get(k)) state[k] = params.get(k);
if (params.get('mindisc')) state.mindisc = Number(params.get('mindisc')) || 0;


function stats() {
  const stores = new Set(DEALS.map((d) => d.store));
  const newLows = DEALS.filter((d) => d.verdict === 'NEW LOW').length;
  const saved = DEALS.reduce((s, d) => s + (d.usual - d.sale), 0);
  const biggest = Math.max(...DEALS.map(pct));
  $('stats').innerHTML = [
    [DEALS.length, 'deals on board'],
    [newLows, 'new-low signals'],
    ['−' + biggest + '%', 'deepest drop'],
    [money(Math.round(saved)), 'tracked savings · ' + stores.size + ' stores'],
  ].map(([b, s]) => `<div class="wstat"><b>${b}</b><span>${s}</span></div>`).join('');
  $('checked-note').textContent = `Board updated ${CHECKED_LABEL}. ${SOURCES_NOTE}`;
  const top = [...DEALS].sort((a, b) => pct(b) - pct(a)).slice(0, 10);
  const items = top.map((d) => `<span><b>−${pct(d)}%</b> ${d.product} · ${money(d.sale)} @ ${d.store}</span>`).join('');
  $('ticker').innerHTML = items + items;
}

function controls() {
  const cats = [...new Set(DEALS.map((d) => d.cat))];
  $('cats').innerHTML = [''].concat(cats).map((c) =>
    `<button type="button" class="chip" data-cat="${c}" aria-pressed="${state.cat === c}">${c || 'All sectors'}</button>`).join('');
  $('cats').querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { state.cat = b.dataset.cat; render(); }));
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  $('store').innerHTML = '<option value="">ALL STORES</option>' + stores.map((s) => `<option>${s}</option>`).join('');
}

function visible() {
  let list = DEALS.filter((d) => {
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.verdict && d.verdict !== state.verdict) return false;
    if (pct(d) < state.mindisc) return false;
    if (state.q && !(d.product + ' ' + d.store + ' ' + d.cat).toLowerCase().includes(state.q.toLowerCase())) return false;
    return true;
  });
  const by = {
    'discount': (a, b) => pct(b) - pct(a),
    'savings': (a, b) => (b.usual - b.sale) - (a.usual - a.sale),
    'price-low': (a, b) => a.sale - b.sale,
    'price-high': (a, b) => b.sale - a.sale,
    'verdict': (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || pct(b) - pct(a),
  }[state.sort];
  return list.sort(by);
}

function card(d) {
  return `<article class="row-card ${VCLASS[d.verdict]}">
    <div class="rc-top"><span>${d.store}</span><span>${d.cat}</span></div>
    <h2>${d.product}</h2>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${pct(d)}%</span></div>
    <span class="signal ${SCLASS[d.verdict]}">▲ SIGNAL: ${d.verdict}</span>
    <p class="evidence">${d.evidence}</p>
    <p class="meta">READ ${CHECKED_LABEL.toUpperCase()} · VIA ${d.source.toUpperCase()}</p>
    <a class="buy" href="${d.url}" target="_blank" rel="noopener">OPEN AT ${d.store.toUpperCase()} →</a>
  </article>`;
}

function render() {
  document.querySelectorAll('#cats .chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)));
  const list = visible();
  $('grid').innerHTML = list.map(card).join('');
  $('empty').hidden = list.length > 0;
  $('count-line').textContent = `CONTACTS: ${list.length} / ${DEALS.length}`;
}

$('q').addEventListener('input', (e) => { state.q = e.target.value; render(); });
$('store').addEventListener('change', (e) => { state.store = e.target.value; render(); });
$('verdict').addEventListener('change', (e) => { state.verdict = e.target.value; render(); });
$('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
$('mindisc').addEventListener('input', (e) => { state.mindisc = Number(e.target.value); $('mindisc-val').textContent = state.mindisc + '%'; render(); });
$('reset').addEventListener('click', () => {
  Object.assign(state, { q: '', cat: '', store: '', verdict: '', mindisc: 0 });
  $('q').value = ''; $('store').value = ''; $('verdict').value = ''; $('mindisc').value = 0; $('mindisc-val').textContent = '0%';
  render();
});

stats();
controls();
$('q').value = state.q; $('verdict').value = state.verdict; $('sort').value = state.sort;
$('mindisc').value = state.mindisc; $('mindisc-val').textContent = state.mindisc + '%';
if (state.store) $('store').value = state.store;
render();
