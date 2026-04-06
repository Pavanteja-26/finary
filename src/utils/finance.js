import { format, parseISO } from 'date-fns';

export const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export const fmtCompact = (n) => {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}k`;
  return `₹${n}`;
};

export const fmtDate = (d) => format(parseISO(d), 'dd MMM yyyy');
export const fmtShort = (d) => format(parseISO(d), 'dd MMM');
export const fmtMonth = (d) => format(parseISO(d), 'MMM yy');

export const getSummary = (txs) => {
  const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expenses, balance: income - expenses, count: txs.length };
};

export const groupByMonth = (txs) => {
  const map = {};
  txs.forEach(t => {
    const key = t.date.slice(0, 7);
    const label = fmtMonth(t.date);
    if (!map[key]) map[key] = { key, label, income: 0, expenses: 0, net: 0, count: 0 };
    if (t.type === 'income') map[key].income += t.amount;
    else map[key].expenses += t.amount;
    map[key].net = map[key].income - map[key].expenses;
    map[key].count++;
  });
  return Object.values(map).sort((a, b) => a.key.localeCompare(b.key));
};

export const getCategoryBreakdown = (txs) => {
  const map = {};
  txs.filter(t => t.type === 'expense').forEach(t => {
    if (!map[t.category]) map[t.category] = { name: t.category, value: 0, color: t.color, icon: t.icon, count: 0 };
    map[t.category].value += t.amount;
    map[t.category].count++;
  });
  return Object.values(map).sort((a, b) => b.value - a.value);
};

export const getInsights = (txs) => {
  const byMonth = groupByMonth(txs);
  const byCategory = getCategoryBreakdown(txs);
  const cur = byMonth[byMonth.length - 1];
  const prev = byMonth[byMonth.length - 2];
  const total = getSummary(txs);
  const savingsRate = cur ? Math.max(0, ((cur.income - cur.expenses) / (cur.income || 1)) * 100) : 0;
  const expChangePct = prev && cur ? ((cur.expenses - prev.expenses) / (prev.expenses || 1)) * 100 : 0;
  return { byMonth, byCategory, cur, prev, total, savingsRate, expChangePct, topCategory: byCategory[0] };
};

export const exportCSV = (txs) => {
  const header = ['Date','Description','Category','Type','Amount (INR)'];
  const rows = txs.map(t => [t.date, `"${t.description}"`, t.category, t.type, t.amount]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'transactions.csv'; a.click();
  URL.revokeObjectURL(url);
};

export const exportJSON = (txs) => {
  const blob = new Blob([JSON.stringify(txs, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'transactions.json'; a.click();
  URL.revokeObjectURL(url);
};
