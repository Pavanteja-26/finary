import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { groupByMonth, fmtCompact, fmt } from '../utils/finance';
import { useState } from 'react';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card" style={{ padding: '10px 14px', boxShadow: 'var(--shadow-lg)', minWidth: 160 }}>
      <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600 }}>{label}</p>
      {payload.map(e => (
        <div key={e.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 4 }}>
          <span style={{ fontSize: 12, color: 'var(--text-sub)', textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: e.color, display: 'inline-block' }} />
            {e.name}
          </span>
          <span className="mono" style={{ fontSize: 12, color: 'var(--text)', fontWeight: 500 }}>
            {fmtCompact(e.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

const VIEWS = ['income', 'expenses', 'net', 'all'];

export default function BalanceTrendChart({ transactions }) {
  const data = groupByMonth(transactions);
  const [view, setView] = useState('all');

  const lines = view === 'all'
    ? [{ key: 'income', color: '#2563eb' }, { key: 'expenses', color: '#dc2626' }, { key: 'net', color: '#16a34a' }]
    : [{ key: view, color: view === 'income' ? '#2563eb' : view === 'expenses' ? '#dc2626' : '#16a34a' }];

  return (
    <div className="card fade-up" style={{ padding: 22, animationDelay: '0.1s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Balance Trend</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>Monthly income vs expenses</p>
        </div>
        <div style={{ display: 'flex', gap: 3, background: 'var(--bg-secondary)', padding: 3, borderRadius: 8 }}>
          {VIEWS.map(v => (
            <button key={v} onClick={() => setView(v)} style={{
              padding: '4px 10px', borderRadius: 6, border: 'none', cursor: 'pointer',
              background: view === v ? 'var(--bg-card)' : 'transparent',
              color: view === v ? 'var(--text)' : 'var(--text-muted)',
              fontSize: 12, fontFamily: 'DM Sans', fontWeight: view === v ? 600 : 400,
              boxShadow: view === v ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s', textTransform: 'capitalize',
            }}>{v}</button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
          <defs>
            {lines.map(l => (
              <linearGradient key={l.key} id={`grad-${l.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={l.color} stopOpacity={0.15} />
                <stop offset="100%" stopColor={l.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          {lines.map(l => (
            <Area key={l.key} type="monotone" dataKey={l.key} stroke={l.color} strokeWidth={2} fill={`url(#grad-${l.key})`} dot={false} activeDot={{ r: 4 }} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
