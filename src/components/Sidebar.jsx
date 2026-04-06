import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, Shield } from 'lucide-react';
import useStore from '../store/useStore';

const NAV = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { id: 'insights', icon: Lightbulb, label: 'Insights' },
];

export default function Sidebar() {
  const { activePage, setActivePage, role, setRole, theme, toggleTheme } = useStore();

  return (
    <aside style={{
      width: 228,
      minHeight: '100vh',
      background: 'var(--bg-card)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0, top: 0, bottom: 0,
      zIndex: 50,
      transition: 'background 0.25s',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 18px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9,
            background: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: 15, letterSpacing: '-0.5px',
          }}>F</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)', letterSpacing: '-0.3px' }}>Finary</div>
            <div className="label" style={{ fontSize: 9.5, marginTop: 1 }}>Finance Dashboard</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '14px 10px', flex: 1 }}>
        <p className="label" style={{ padding: '0 10px', marginBottom: 6 }}>Menu</p>
        {NAV.map(item => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button key={item.id} onClick={() => setActivePage(item.id)} className="btn" style={{
              width: '100%', padding: '9px 10px', borderRadius: 9, border: 'none',
              background: active ? 'var(--accent-bg)' : 'transparent',
              color: active ? 'var(--accent)' : 'var(--text-sub)',
              fontWeight: active ? 600 : 400,
              fontSize: 13.5, textAlign: 'left', marginBottom: 2,
              justifyContent: 'flex-start',
              transition: 'all 0.15s',
            }}>
              <Icon size={15} strokeWidth={active ? 2.2 : 1.8} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Role Switcher */}
      <div style={{ padding: '14px 10px', borderTop: '1px solid var(--border)' }}>
        <p className="label" style={{ padding: '0 10px', marginBottom: 8 }}>Role Demo</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {['admin', 'viewer'].map(r => (
            <button key={r} onClick={() => setRole(r)} className="btn" style={{
              width: '100%', padding: '8px 10px', borderRadius: 9,
              background: role === r ? 'var(--accent-bg)' : 'transparent',
              color: role === r ? 'var(--accent)' : 'var(--text-muted)',
              border: 'none', fontSize: 13, fontWeight: role === r ? 600 : 400,
              justifyContent: 'flex-start',
            }}>
              <Shield size={13} strokeWidth={1.8} />
              {r.charAt(0).toUpperCase() + r.slice(1)}
              {role === r && <span style={{ marginLeft: 'auto', fontSize: 10, opacity: 0.7 }}>Active</span>}
            </button>
          ))}
        </div>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', padding: '6px 10px 0', lineHeight: 1.5 }}>
          {role === 'admin' ? '✓ Can add, edit & delete' : '○ Read-only access'}
        </p>
      </div>

      {/* Theme toggle */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid var(--border)' }}>
        <button onClick={toggleTheme} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', gap: 8 }}>
          {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </aside>
  );
}
