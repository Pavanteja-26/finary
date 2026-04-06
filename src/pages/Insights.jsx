import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import useStore from '../store/useStore';
import { getInsights, fmt, fmtCompact } from '../utils/finance';
import { TrendingUp, TrendingDown, PiggyBank, Award, Flame, AlertCircle } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card" style={{ padding: '10px 14px', boxShadow: 'var(--shadow-lg)' }}>
      <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600 }}>{label}</p>
      {payload.map(e => (
        <div key={e.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 4 }}>
          <span style={{ fontSize: 12, color: 'var(--text-sub)', textTransform: 'capitalize' }}>{e.name}</span>
          <span className="mono" style={{ fontSize: 12, color: 'var(--text)', fontWeight: 500 }}>{fmtCompact(e.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function Insights() {
  const { transactions } = useStore();
  const { byMonth, byCategory, cur, prev, savingsRate, expChangePct, topCategory } = getInsights(transactions);

  const insightCards = [
    {
      icon: Award,
      label: 'Top Spending',
      value: topCategory ? `${topCategory.icon} ${topCategory.name}` : '—',
      sub: topCategory ? `${fmt(topCategory.value)} total · ${topCategory.count} transactions` : 'No data',
      color: 'var(--amber)',
      bg: 'var(--amber-bg)',
    },
    {
      icon: PiggyBank,
      label: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      sub: cur ? `${fmt(cur.income - cur.expenses)} saved this month` : 'No data',
      color: savingsRate > 20 ? 'var(--green)' : 'var(--red)',
      bg: savingsRate > 20 ? 'var(--green-bg)' : 'var(--red-bg)',
    },
    {
      icon: expChangePct > 0 ? Flame : TrendingDown,
      label: 'Expense Trend',
      value: `${expChangePct > 0 ? '+' : ''}${expChangePct.toFixed(1)}%`,
      sub: `vs previous month ${prev ? `(${fmt(prev.expenses)})` : ''}`,
      color: expChangePct > 10 ? 'var(--red)' : expChangePct < 0 ? 'var(--green)' : 'var(--amber)',
      bg: expChangePct > 10 ? 'var(--red-bg)' : expChangePct < 0 ? 'var(--green-bg)' : 'var(--amber-bg)',
    },
    {
      icon: TrendingUp,
      label: 'This Month Net',
      value: cur ? fmtCompact(cur.net) : '₹0',
      sub: cur ? `Income: ${fmtCompact(cur.income)} · Exp: ${fmtCompact(cur.expenses)}` : 'No data',
      color: cur?.net >= 0 ? 'var(--green)' : 'var(--red)',
      bg: cur?.net >= 0 ? 'var(--green-bg)' : 'var(--red-bg)',
    },
  ];

  return (
    <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Insight cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {insightCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="card card-hover fade-up" style={{ padding: 20, animationDelay: `${i * 0.07}s` }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9, background: c.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14,
              }}>
                <Icon size={16} color={c.color} strokeWidth={2} />
              </div>
              <p className="label" style={{ marginBottom: 5 }}>{c.label}</p>
              <p className="mono" style={{ fontSize: 20, fontWeight: 500, color: c.color, letterSpacing: '-0.3px', lineHeight: 1, marginBottom: 6 }}>
                {c.value}
              </p>
              <p style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{c.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Monthly comparison bar chart */}
      <div className="card fade-up" style={{ padding: 22, animationDelay: '0.15s' }}>
        <div style={{ marginBottom: 18 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Monthly Comparison</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>Income vs expenses per month</p>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byMonth} margin={{ top: 5, right: 5, left: -15, bottom: 0 }} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="income" fill="var(--accent)" radius={[4, 4, 0, 0]} opacity={0.85} />
            <Bar dataKey="expenses" fill="var(--red)" radius={[4, 4, 0, 0]} opacity={0.75} />
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: 18, justifyContent: 'center', marginTop: 10 }}>
          {[{ color: 'var(--accent)', label: 'Income' }, { color: 'var(--red)', label: 'Expenses' }].map(l => (
            <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      {/* Category spending table */}
      <div className="card fade-up" style={{ padding: 22, animationDelay: '0.2s' }}>
        <div style={{ marginBottom: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Category Analysis</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>All-time spending by category</p>
        </div>

        {byCategory.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)', fontSize: 13 }}>
            No expense data to show
          </div>
        ) : (
          <div>
            {/* Table header */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', padding: '8px 12px', borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)', borderRadius: '8px 8px 0 0' }}>
              {['Category', 'Transactions', 'Total', 'Share'].map(h => (
                <span key={h} className="label">{h}</span>
              ))}
            </div>
            {byCategory.map((cat, i) => {
              const total = byCategory.reduce((s, c) => s + c.value, 0);
              const pct = ((cat.value / total) * 100).toFixed(1);
              return (
                <div key={cat.name} style={{
                  display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
                  padding: '11px 12px', alignItems: 'center',
                  borderBottom: i < byCategory.length - 1 ? '1px solid var(--border)' : 'none',
                  transition: 'background 0.12s',
                  animationDelay: `${0.2 + i * 0.03}s`,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{cat.icon}</div>
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{cat.name}</span>
                  </div>
                  <span className="mono" style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{cat.count}</span>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{fmtCompact(cat.value)}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, height: 4, borderRadius: 99, background: 'var(--bg-secondary)', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: cat.color, borderRadius: 99, transition: 'width 0.5s ease' }} />
                    </div>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', width: 32 }}>{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Smart observation */}
      {expChangePct > 15 && (
        <div className="card fade-up" style={{
          padding: '16px 20px', borderColor: 'var(--amber)',
          background: 'var(--amber-bg)', animationDelay: '0.3s',
          display: 'flex', gap: 12, alignItems: 'flex-start',
        }}>
          <AlertCircle size={16} color="var(--amber)" style={{ marginTop: 2, flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--amber)', marginBottom: 3 }}>Spending Alert</p>
            <p style={{ fontSize: 12.5, color: 'var(--text-sub)', lineHeight: 1.6 }}>
              Your expenses increased by <strong>{expChangePct.toFixed(1)}%</strong> compared to last month.
              Your top category is <strong>{topCategory?.name}</strong>. Consider reviewing your {topCategory?.name?.toLowerCase()} spending.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
