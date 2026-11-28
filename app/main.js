import { CATEGORIES, DEFAULT_STATE } from './data.js';

const KEY = 'dapurledger-v1';
const app = document.getElementById('app');
const nav = document.getElementById('nav');

let state = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* fresh start */ }
  return structuredClone(DEFAULT_STATE);
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

const rp = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
const catById = (id) => CATEGORIES.find((c) => c.id === id);
const totalIncome = () => state.income.reduce((s, i) => s + i.amount, 0);
const spentIn = (id) => state.transactions.filter((t) => t.category === id).reduce((s, t) => s + t.amount, 0);
const totalSpent = () => state.transactions.reduce((s, t) => s + t.amount, 0);
const uid = () => 'x' + Math.random().toString(36).slice(2, 9);

document.getElementById('month-label').textContent = state.month;

function navHtml(active) {
  const pages = [['dashboard', 'Dashboard'], ['budget', 'Budget Plan'], ['transactions', 'Transactions'], ['goals', 'Savings Goals']];
  nav.innerHTML = pages.map(([id, label]) => `<a href="#/${id}" class="${id === active ? 'on' : ''}">${label}</a>`).join('');
}

function donutSvg() {
  const total = totalSpent() || 1;
  let angle = -Math.PI / 2;
  const parts = CATEGORIES.map((c) => {
    const v = spentIn(c.id);
    if (!v) return '';
    const sweep = (v / total) * Math.PI * 2;
    const x1 = 90 + 74 * Math.cos(angle), y1 = 90 + 74 * Math.sin(angle);
    angle += sweep;
    const x2 = 90 + 74 * Math.cos(angle), y2 = 90 + 74 * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    return `<path d="M ${x1} ${y1} A 74 74 0 ${large} 1 ${x2} ${y2}" stroke="${c.color}" stroke-width="26" fill="none"/>`;
  }).join('');
  return `<svg viewBox="0 0 180 180" class="donut" role="img" aria-label="Spending by category">${parts}
    <text x="90" y="86" text-anchor="middle" class="donut-big">${rp(totalSpent())}</text>
    <text x="90" y="106" text-anchor="middle" class="donut-small">spent so far</text></svg>`;
}

function ruleBar() {
  const income = totalIncome() || 1;
  const kinds = { needs: 0, wants: 0, savings: 0 };
  for (const c of CATEGORIES) kinds[c.kind] += spentIn(c.id);
  const rows = [['Needs', kinds.needs, 50], ['Wants', kinds.wants, 30], ['Savings', kinds.savings, 20]]
    .map(([label, v, target]) => {
      const p = (v / income) * 100;
      return `<div class="rule"><span class="rule-label">${label}</span>
        <span class="rule-track"><span class="rule-fill" style="width:${Math.min(100, p)}%"></span>
        <span class="rule-mark" style="left:${target}%"></span></span>
        <span class="rule-val">${p.toFixed(1)}% of income (guide ${target}%)</span></div>`;
    }).join('');
  return `<section class="panel"><h3>50 / 30 / 20 check</h3>${rows}
    <p class="src">The classic rule of thumb: half of income to needs, 30% to wants, 20% to savings. The tick marks the guide.</p></section>`;
}

function dashboardHtml() {
  const income = totalIncome(), spent = totalSpent(), left = income - spent;
  const legend = CATEGORIES.filter((c) => spentIn(c.id) > 0).map((c) =>
    `<li><span class="swatch" style="background:${c.color}"></span>${c.name} — ${rp(spentIn(c.id))}</li>`).join('');
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
    .map((t) => `<tr><td>${t.date}</td><td>${t.name}</td><td>${catById(t.category).name}</td><td class="num">${rp(t.amount)}</td></tr>`).join('');
  return `
    <section class="cards">
      <div class="card"><span class="card-label">Income</span><strong class="card-value">${rp(income)}</strong><span class="card-note">${state.income.length} sources</span></div>
      <div class="card"><span class="card-label">Spent</span><strong class="card-value">${rp(spent)}</strong><span class="card-note">${state.transactions.length} transactions</span></div>
      <div class="card"><span class="card-label">Remaining</span><strong class="card-value ${left < 0 ? 'neg' : ''}">${rp(left)}</strong><span class="card-note">${left >= 0 ? 'Still in the black' : 'Over budget!'}</span></div>
      <div class="card"><span class="card-label">Saved this month</span><strong class="card-value">${rp(spentIn('savings'))}</strong><span class="card-note">of ${rp(state.budgets.savings)} planned</span></div>
    </section>
    <div class="cols">
      <section class="panel"><h3>Spending by category</h3><div class="donut-row">${donutSvg()}<ul class="legend">${legend}</ul></div></section>
      ${ruleBar()}
    </div>
    <section class="panel"><h3>Latest transactions</h3>
      <table class="data"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>${recent}</tbody></table>
      <p><a href="#/transactions">See all transactions →</a></p></section>`;
}

function budgetHtml() {
  const rows = CATEGORIES.map((c) => {
    const planned = state.budgets[c.id] || 0;
    const spent = spentIn(c.id);
    const p = planned ? Math.min(100, (spent / planned) * 100) : 0;
    const over = spent > planned;
    return `<tr>
      <td><span class="swatch" style="background:${c.color}"></span>${c.name}</td>
      <td class="num"><input class="amt" data-budget="${c.id}" type="number" value="${planned}" min="0" step="50000"></td>
      <td class="num">${rp(spent)}</td>
      <td class="num ${over ? 'neg' : ''}">${rp(planned - spent)}</td>
      <td class="barcell"><span class="bar"><span class="bar-fill ${over ? 'over' : ''}" style="width:${p}%"></span></span></td>
    </tr>`;
  }).join('');
  const inc = state.income.map((i) => `
    <div class="inc-row"><input data-inc-name="${i.id}" value="${i.name}">
    <input class="amt" data-inc-amt="${i.id}" type="number" value="${i.amount}" min="0" step="100000">
    <button data-inc-del="${i.id}" class="mini">✕</button></div>`).join('');
  return `
    <section class="panel"><h3>Income sources</h3>${inc}
      <button id="inc-add" class="btn">+ Add income</button>
      <p class="src">Total income: <strong>${rp(totalIncome())}</strong></p></section>
    <section class="panel"><h3>Monthly budget plan — ${state.month}</h3>
      <table class="data"><thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th class="num">Left</th><th>Progress</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <p class="src">Edit any planned amount; totals and bars update instantly and are saved on this device.</p></section>`;
}

function transactionsHtml(filter = 'all') {
  const list = [...state.transactions]
    .filter((t) => filter === 'all' || t.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date));
  const rows = list.map((t) => `<tr><td>${t.date}</td><td>${t.name}</td>
    <td><span class="swatch" style="background:${catById(t.category).color}"></span>${catById(t.category).name}</td>
    <td class="num">${rp(t.amount)}</td><td><button data-tx-del="${t.id}" class="mini">✕</button></td></tr>`).join('');
  const opts = CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  return `
    <section class="panel"><h3>Add a transaction</h3>
      <form id="tx-form" class="tx-form">
        <input name="date" type="date" required value="2026-11-28">
        <input name="name" required placeholder="What was it?">
        <select name="category">${opts}</select>
        <input name="amount" type="number" required min="1" step="1000" placeholder="Amount (Rp)">
        <button class="btn" type="submit">Add</button>
      </form></section>
    <section class="panel"><h3>Transactions (${list.length})</h3>
      <label>Filter <select id="tx-filter"><option value="all">All categories</option>${opts}</select></label>
      <table class="data"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows || '<tr><td colspan="5">Nothing here yet.</td></tr>'}</tbody></table></section>`;
}

function goalsHtml() {
  const cards = state.goals.map((g) => {
    const p = Math.min(100, (g.saved / g.target) * 100);
    return `<div class="goal">
      <div class="goal-head"><strong>${g.name}</strong><span>${p.toFixed(0)}%</span></div>
      <span class="bar"><span class="bar-fill" style="width:${p}%"></span></span>
      <p class="src">${rp(g.saved)} of ${rp(g.target)} — ${rp(g.target - g.saved)} to go</p>
      <div class="goal-actions">
        <button data-goal-add="${g.id}" class="btn">+ Rp500k</button>
        <button data-goal-del="${g.id}" class="mini">✕</button>
      </div></div>`;
  }).join('');
  return `
    <section class="panel"><h3>Savings goals</h3><div class="goals">${cards}</div></section>
    <section class="panel"><h3>New goal</h3>
      <form id="goal-form" class="tx-form">
        <input name="name" required placeholder="Goal name">
        <input name="target" type="number" required min="100000" step="100000" placeholder="Target (Rp)">
        <button class="btn" type="submit">Add goal</button>
      </form></section>`;
}

function bind(page) {
  app.querySelectorAll('[data-budget]').forEach((el) => el.addEventListener('change', () => {
    state.budgets[el.dataset.budget] = Number(el.value) || 0; save(); render(page);
  }));
  app.querySelectorAll('[data-inc-name]').forEach((el) => el.addEventListener('change', () => {
    state.income.find((i) => i.id === el.dataset.incName).name = el.value; save();
  }));
  app.querySelectorAll('[data-inc-amt]').forEach((el) => el.addEventListener('change', () => {
    state.income.find((i) => i.id === el.dataset.incAmt).amount = Number(el.value) || 0; save(); render(page);
  }));
  app.querySelectorAll('[data-inc-del]').forEach((el) => el.addEventListener('click', () => {
    state.income = state.income.filter((i) => i.id !== el.dataset.incDel); save(); render(page);
  }));
  const incAdd = document.getElementById('inc-add');
  if (incAdd) incAdd.addEventListener('click', () => {
    state.income.push({ id: uid(), name: 'New income', amount: 0 }); save(); render(page);
  });
  const txForm = document.getElementById('tx-form');
  if (txForm) txForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(txForm);
    state.transactions.push({ id: uid(), date: f.get('date'), name: f.get('name'), category: f.get('category'), amount: Number(f.get('amount')) });
    save(); render(page);
  });
  const txFilter = document.getElementById('tx-filter');
  if (txFilter) txFilter.addEventListener('change', () => {
    app.innerHTML = transactionsHtml(txFilter.value);
    document.getElementById('tx-filter').value = txFilter.value;
    bind(page);
  });
  app.querySelectorAll('[data-tx-del]').forEach((el) => el.addEventListener('click', () => {
    state.transactions = state.transactions.filter((t) => t.id !== el.dataset.txDel); save(); render(page);
  }));
  app.querySelectorAll('[data-goal-add]').forEach((el) => el.addEventListener('click', () => {
    const g = state.goals.find((x) => x.id === el.dataset.goalAdd);
    g.saved = Math.min(g.target, g.saved + 500000); save(); render(page);
  }));
  app.querySelectorAll('[data-goal-del]').forEach((el) => el.addEventListener('click', () => {
    state.goals = state.goals.filter((x) => x.id !== el.dataset.goalDel); save(); render(page);
  }));
  const goalForm = document.getElementById('goal-form');
  if (goalForm) goalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(goalForm);
    state.goals.push({ id: uid(), name: f.get('name'), target: Number(f.get('target')), saved: 0 });
    save(); render(page);
  });
}

function render(page = (location.hash.replace('#/', '') || 'dashboard')) {
  navHtml(page);
  app.innerHTML =
    page === 'budget' ? budgetHtml() :
    page === 'transactions' ? transactionsHtml() :
    page === 'goals' ? goalsHtml() : dashboardHtml();
  bind(page);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => render());
render();
