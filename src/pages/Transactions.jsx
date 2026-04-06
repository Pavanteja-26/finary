import { useState } from 'react';
import { Search, SlidersHorizontal, Edit2, Trash2, Plus, X, ChevronUp, ChevronDown } from 'lucide-react';
import useStore from '../store/useStore';
import { CATEGORIES } from '../data/mockData';
import { fmt, fmtDate } from '../utils/finance';

export default function Transactions() {
  const { role, filters, setFilter, resetFilters, getFiltered, openModal, deleteTransaction } = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const txs = getFiltered();
  const hasFilters = filters.search || filters.type !== 'all' || filters.category !== 'all' || filters.dateFrom || filters.dateTo;

  const toggleSort = (col) => {
    if (filters.sortBy === col) setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc');
    else { setFilter('sortBy', col); setFilter('sortDir', 'desc'); }
  };

  const SortIcon = ({ col }) => {
    if (filters.sortBy !== col) return <span style={{ opacity: 0.2 }}><ChevronUp size={11} /></span>;
    return filters.sortDir === 'asc' ? <ChevronUp size={11} color="var(--accent)" /> : <ChevronDown size={11} color="var(--accent)" />;
  };

  const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <div style={{ padding: '24px 28px' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
          <input
            placeholder="Search transactions…"
            value={filters.search}
            onChange={e => setFilter('search', e.target.value)}
            style={{ paddingLeft: 32 }}
          />
        </div>

        <button className="btn btn-secondary" onClick={() => setShowFilters(v => !v)}>
          <SlidersHorizontal size={14} /> Filters
          {hasFilters && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', marginLeft: 2 }} />}
        </button>

        {hasFilters && (
          <button className="btn btn-ghost" onClick={resetFilters}>
            <X size={13} /> Clear
          </button>
        )}

        {role === 'admin' && (
          <button className="btn btn-primary" onClick={() => openModal({ type: 'add' })}>
            <Plus size={14} /> Add
          </button>
        )}
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="card fade-up" style={{ padding: 16, marginBottom: 14, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
          <div>
            <label className="label" style={{ display: 'block', marginBottom: 5 }}>Type</label>
            <select value={filters.type} onChange={e => setFilter('type', e.target.value)}>
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div>
            <label className="label" style={{ display: 'block', marginBottom: 5 }}>Category</label>
            <select value={filters.category} onChange={e => setFilter('category', e.target.value)}>
              <option value="all">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label" style={{ display: 'block', marginBottom: 5 }}>From</label>
            <input type="date" value={filters.dateFrom} onChange={e => setFilter('dateFrom', e.target.value)} />
          </div>
          <div>
            <label className="label" style={{ display: 'block', marginBottom: 5 }}>To</label>
            <input type="date" value={filters.dateTo} onChange={e => setFilter('dateTo', e.target.value)} />
          </div>
        </div>
      )}

      {/* Summary row */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
        {[
          { label: `${txs.length} transactions`, color: 'var(--text-muted)' },
          { label: `+${fmt(income)}`, color: 'var(--green)' },
          { label: `−${fmt(expenses)}`, color: 'var(--red)' },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {i > 0 && <span style={{ color: 'var(--border-strong)', fontSize: 12 }}>|</span>}
            <span className="mono" style={{ fontSize: 12.5, color: s.color, fontWeight: 500 }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        {/* Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 0.8fr 1fr 80px',
          padding: '11px 16px', borderBottom: '1px solid var(--border)',
          background: 'var(--bg-secondary)',
        }}>
          {[
            { label: 'Description', col: 'description' },
            { label: 'Category', col: null },
            { label: 'Date', col: 'date' },
            { label: 'Type', col: null },
            { label: 'Amount', col: 'amount' },
            { label: '', col: null },
          ].map((h, i) => (
            <div key={i} onClick={h.col ? () => toggleSort(h.col) : undefined}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                cursor: h.col ? 'pointer' : 'default',
                userSelect: 'none',
              }}>
              <span className="label">{h.label}</span>
              {h.col && <SortIcon col={h.col} />}
            </div>
          ))}
        </div>

        {/* Rows */}
        {txs.length === 0 ? (
          <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>🔍</div>
            No transactions match your filters
          </div>
        ) : (
          txs.map((tx, i) => (
            <div key={tx.id} className="fade-up" style={{
              display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 0.8fr 1fr 80px',
              padding: '12px 16px',
              borderBottom: i < txs.length - 1 ? '1px solid var(--border)' : 'none',
              alignItems: 'center',
              transition: 'background 0.12s',
              animationDelay: `${i * 0.025}s`,
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Description */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                  background: tx.type === 'income' ? 'var(--green-bg)' : 'var(--bg-secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                }}>{tx.icon}</div>
                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {tx.description}
                </span>
              </div>

              {/* Category */}
              <span style={{ fontSize: 12.5, color: 'var(--text-sub)' }}>{tx.category}</span>

              {/* Date */}
              <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmtDate(tx.date)}</span>

              {/* Type */}
              <span className={`badge badge-${tx.type}`}>{tx.type}</span>

              {/* Amount */}
              <span className="mono" style={{
                fontSize: 13.5, fontWeight: 500,
                color: tx.type === 'income' ? 'var(--green)' : 'var(--text)',
              }}>
                {tx.type === 'income' ? '+' : '−'}{fmt(tx.amount)}
              </span>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end', opacity: 0, transition: 'opacity 0.15s' }}
                className="row-actions">
                {role === 'admin' && (
                  <>
                    <button className="btn btn-icon" onClick={() => openModal({ type: 'edit', data: tx })} title="Edit">
                      <Edit2 size={13} />
                    </button>
                    <button className="btn btn-danger" style={{ padding: '6px 8px', borderRadius: 8 }}
                      onClick={() => setConfirmDelete(tx.id)} title="Delete">
                      <Trash2 size={13} />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fade-in" style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300,
        }}>
          <div className="card scale-in" style={{ padding: 28, maxWidth: 360, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🗑️</div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>Delete transaction?</h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 22 }}>This cannot be undone.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn btn-danger" style={{ flex: 1, justifyContent: 'center', border: '1px solid var(--red)' }}
                onClick={() => { deleteTransaction(confirmDelete); setConfirmDelete(null); }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      <style>{`.card:hover .row-actions { opacity: 1 !important; }`}</style>
    </div>
  );
}
