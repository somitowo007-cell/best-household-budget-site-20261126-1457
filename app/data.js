// Sample household budget in Indonesian rupiah: a two-income family in
// Jakarta, November 2026. Amounts are realistic monthly figures; the
// visitor can edit everything and their changes persist in localStorage.

export const CATEGORIES = [
  { id: 'housing', name: 'Housing & Rent', kind: 'needs', color: '#0f766e' },
  { id: 'groceries', name: 'Groceries & Food', kind: 'needs', color: '#65a30d' },
  { id: 'transport', name: 'Transport', kind: 'needs', color: '#0284c7' },
  { id: 'utilities', name: 'Utilities & Bills', kind: 'needs', color: '#7c3aed' },
  { id: 'health', name: 'Health', kind: 'needs', color: '#db2777' },
  { id: 'education', name: 'Education', kind: 'needs', color: '#d97706' },
  { id: 'dining', name: 'Eating Out', kind: 'wants', color: '#ea580c' },
  { id: 'entertainment', name: 'Entertainment', kind: 'wants', color: '#9333ea' },
  { id: 'shopping', name: 'Shopping', kind: 'wants', color: '#e11d48' },
  { id: 'savings', name: 'Savings & Investment', kind: 'savings', color: '#059669' },
];

export const DEFAULT_STATE = {
  month: 'November 2026',
  income: [
    { id: 'inc1', name: 'Salary — Andi', amount: 12500000 },
    { id: 'inc2', name: 'Salary — Sari', amount: 9800000 },
    { id: 'inc3', name: 'Freelance design', amount: 1500000 },
  ],
  budgets: {
    housing: 5500000, groceries: 4200000, transport: 1600000, utilities: 1250000,
    health: 800000, education: 1500000, dining: 1200000, entertainment: 700000,
    shopping: 900000, savings: 4000000,
  },
  transactions: [
    { id: 't1', date: '2026-11-01', name: 'Rent — apartment Tebet', category: 'housing', amount: 5500000 },
    { id: 't2', date: '2026-11-02', name: 'Weekly groceries — Super Indo', category: 'groceries', amount: 865000 },
    { id: 't3', date: '2026-11-03', name: 'Electricity token PLN', category: 'utilities', amount: 500000 },
    { id: 't4', date: '2026-11-04', name: 'KRL + TransJakarta cards', category: 'transport', amount: 300000 },
    { id: 't5', date: '2026-11-05', name: 'BPJS Kesehatan family', category: 'health', amount: 450000 },
    { id: 't6', date: '2026-11-06', name: 'School SPP — Nadia', category: 'education', amount: 1200000 },
    { id: 't7', date: '2026-11-07', name: 'Dinner — sate & gultik', category: 'dining', amount: 285000 },
    { id: 't8', date: '2026-11-08', name: 'Internet IndiHome', category: 'utilities', amount: 375000 },
    { id: 't9', date: '2026-11-09', name: 'Groceries — pasar tradisional', category: 'groceries', amount: 620000 },
    { id: 't10', date: '2026-11-10', name: 'Fuel Pertamax', category: 'transport', amount: 400000 },
    { id: 't11', date: '2026-11-11', name: 'Streaming subscriptions', category: 'entertainment', amount: 189000 },
    { id: 't12', date: '2026-11-12', name: 'Transfer to savings (RDPU)', category: 'savings', amount: 2500000 },
    { id: 't13', date: '2026-11-13', name: 'Kids shoes — Tokopedia', category: 'shopping', amount: 459000 },
    { id: 't14', date: '2026-11-14', name: 'Water PAM + waste fee', category: 'utilities', amount: 185000 },
    { id: 't15', date: '2026-11-15', name: 'Weekly groceries — Super Indo', category: 'groceries', amount: 912000 },
    { id: 't16', date: '2026-11-16', name: 'Coffee & lunch with friends', category: 'dining', amount: 340000 },
    { id: 't17', date: '2026-11-17', name: 'Vitamins & pharmacy', category: 'health', amount: 215000 },
    { id: 't18', date: '2026-11-18', name: 'Books & school supplies', category: 'education', amount: 275000 },
    { id: 't19', date: '2026-11-19', name: 'Cinema — family movie', category: 'entertainment', amount: 240000 },
    { id: 't20', date: '2026-11-20', name: 'Emergency fund top-up', category: 'savings', amount: 1500000 },
  ],
  goals: [
    { id: 'g1', name: 'Emergency fund (6 months)', target: 60000000, saved: 38500000 },
    { id: 'g2', name: 'Umrah for parents', target: 70000000, saved: 21000000 },
    { id: 'g3', name: 'New motorbike', target: 28000000, saved: 8400000 },
  ],
};
