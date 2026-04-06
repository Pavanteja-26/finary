import { Download, Bell, Plus, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import useStore from '../store/useStore';
import { exportCSV, exportJSON } from '../utils/finance';

const PAGE_META = {
  dashboard: { title: 'Dashboard', sub: 'Overview of your financial health' },
  transactions: { title: 'Transactions', sub: 'View and manage your activity' },
  insights: { title: 'Insights', sub: 'Understand your spending patterns' },
};

export default function Header() {
  const { activePage, transactions, role, openModal } = useStore();
  const meta = PAGE_META[activePage];
  const [showExport, setShowExport] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setShowExport(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header style={{
      height: 60,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 28px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg)',
      position: 'sticky', top: 0, zIndex: 40,
      transition: 'background 0.25s',
    }}>
      <div>
        <h1 style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.3px', lineHeight: 1 }}>
          {meta.title}
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{meta.sub}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {role === 'admin' && (
          <button className="btn btn-primary" onClick={() => openModal({ type: 'add' })}>
            <Plus size={14} /> Add Transaction
          </button>
        )}

        {/* Export dropdown */}
        <div style={{ position: 'relative' }} ref={ref}>
          <button className="btn btn-secondary" onClick={() => setShowExport(v => !v)}>
            <Download size={14} /> Export <ChevronDown size={12} />
          </button>
          {showExport && (
            <div className="card scale-in" style={{
              position: 'absolute', right: 0, top: 'calc(100% + 6px)',
              minWidth: 150, padding: 5, zIndex: 100, boxShadow: 'var(--shadow-lg)',
            }}>
              {[
                { label: '📄 Export CSV', fn: () => { exportCSV(transactions); setShowExport(false); } },
                { label: '{ } Export JSON', fn: () => { exportJSON(transactions); setShowExport(false); } },
              ].map(item => (
                <button key={item.label} onClick={item.fn} className="btn btn-ghost" style={{
                  width: '100%', justifyContent: 'flex-start', fontSize: 13, borderRadius: 7,
                }}>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="btn btn-icon" style={{ border: '1px solid var(--border)', borderRadius: 9 }}>
          <Bell size={15} />
        </button>

        {/* Avatar */}
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: role === 'admin' ? 'var(--accent)' : 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700,
          color: role === 'admin' ? '#fff' : 'var(--text-sub)',
          cursor: 'pointer',
        }}>
          {role === 'admin' ? 'A' : 'V'}
        </div>
      </div>
    </header>
  );
}
