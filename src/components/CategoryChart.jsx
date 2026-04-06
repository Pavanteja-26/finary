import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { getCategoryBreakdown, fmtCompact, fmt } from '../utils/finance';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="card" style={{ padding: '10px 14px', boxShadow: 'var(--shadow-lg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <span style={{ fontSize: 16 }}>{d.icon}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{d.name}</span>
      </div>
      <p className="mono" style={{ fontSize: 14, color: d.color, fontWeight: 500 }}>{fmt(d.value)}</p>
      <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{d.count} transactions</p>
    </div>
  );
};

export default function CategoryChart({ transactions }) {
  const data = getCategoryBreakdown(transactions).slice(0, 8);
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="card fade-up" style={{ padding: 22, animationDelay: '0.15s' }}>
      <div style={{ marginBottom: 18 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Spending by Category</h3>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>Expense breakdown</p>
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 150, height: 150, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={46} outerRadius={68} paddingAngle={2} dataKey="value" strokeWidth={0}>
                {data.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', pointerEvents: 'none',
          }}>
            <span className="label" style={{ fontSize: 9 }}>TOTAL</span>
            <span className="mono" style={{ fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>
              {fmtCompact(total)}
            </span>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7 }}>
          {data.slice(0, 6).map(d => {
            const pct = ((d.value / total) * 100).toFixed(0);
            return (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: 'var(--text-sub)', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {d.icon} {d.name}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <div style={{ width: 40, height: 3, borderRadius: 99, background: 'var(--bg-secondary)', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: d.color, borderRadius: 99 }} />
                  </div>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', width: 24, textAlign: 'right' }}>{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
