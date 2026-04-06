import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { fmt, fmtCompact } from '../utils/finance';

export default function SummaryCards({ summary }) {
  const cards = [
    {
      label: 'Net Balance',
      value: summary.balance,
      icon: Wallet,
      color: 'var(--accent)',
      bg: 'var(--accent-bg)',
      trend: '+8.2%',
      up: true,
      sub: 'Lifetime total',
    },
    {
      label: 'Total Income',
      value: summary.income,
      icon: TrendingUp,
      color: 'var(--green)',
      bg: 'var(--green-bg)',
      trend: '+12.4%',
      up: true,
      sub: 'vs last month',
    },
    {
      label: 'Total Expenses',
      value: summary.expenses,
      icon: TrendingDown,
      color: 'var(--red)',
      bg: 'var(--red-bg)',
      trend: '+3.1%',
      up: false,
      sub: 'vs last month',
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
      {cards.map((c, i) => {
        const Icon = c.icon;
        const TrendIcon = c.up ? ArrowUpRight : ArrowDownRight;
        return (
          <div key={c.label} className="card card-hover fade-up" style={{ padding: 22, animationDelay: `${i * 0.07}s` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: c.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={16} color={c.color} strokeWidth={2} />
              </div>
              <span style={{
                display: 'flex', alignItems: 'center', gap: 2,
                fontSize: 11.5, fontWeight: 600,
                color: c.up ? 'var(--green)' : 'var(--red)',
                background: c.up ? 'var(--green-bg)' : 'var(--red-bg)',
                padding: '3px 8px', borderRadius: 99,
              }}>
                <TrendIcon size={10} />
                {c.trend}
              </span>
            </div>
            <p className="label" style={{ marginBottom: 6 }}>{c.label}</p>
            <p className="mono" style={{ fontSize: 24, fontWeight: 500, color: 'var(--text)', letterSpacing: '-0.5px', lineHeight: 1 }}>
              {fmtCompact(c.value)}
            </p>
            <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6 }}>{c.sub}</p>
          </div>
        );
      })}
    </div>
  );
}
