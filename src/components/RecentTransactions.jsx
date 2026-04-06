import { ArrowRight } from 'lucide-react';
import useStore from '../store/useStore';
import { fmtCompact, fmtShort } from '../utils/finance';

export default function RecentTransactions({ transactions }) {
  const { setActivePage } = useStore();
  const recent = transactions.slice(0, 7);

  return (
    <div className="card fade-up" style={{ padding: 22, animationDelay: '0.2s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Recent Transactions</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>Latest activity</p>
        </div>
        <button className="btn btn-ghost" style={{ fontSize: 12.5 }} onClick={() => setActivePage('transactions')}>
          View all <ArrowRight size={13} />
        </button>
      </div>

      {recent.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)', fontSize: 13 }}>
          No transactions yet
        </div>
      ) : (
        <div>
          {recent.map((tx, i) => (
            <div key={tx.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 6px', borderRadius: 9,
              borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none',
              transition: 'background 0.15s',
              animationDelay: `${0.2 + i * 0.04}s`,
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{
                width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                background: tx.type === 'income' ? 'var(--green-bg)' : 'var(--bg-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>{tx.icon}</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {tx.description}
                </p>
                <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                  {tx.category} · {fmtShort(tx.date)}
                </p>
              </div>

              <span className="mono" style={{
                fontSize: 13.5, fontWeight: 500, flexShrink: 0,
                color: tx.type === 'income' ? 'var(--green)' : 'var(--text)',
              }}>
                {tx.type === 'income' ? '+' : '−'}{fmtCompact(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
