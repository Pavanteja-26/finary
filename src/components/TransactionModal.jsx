import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import useStore from '../store/useStore';
import { CATEGORIES, CATEGORY_META } from '../data/mockData';
import { format } from 'date-fns';

export default function TransactionModal() {
  const { modal, closeModal, addTransaction, editTransaction } = useStore();
  const isEdit = modal?.type === 'edit';
  const tx = modal?.data;

  const empty = { description: '', amount: '', category: 'Food & Dining', type: 'expense', date: format(new Date(), 'yyyy-MM-dd') };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit && tx) setForm({ description: tx.description, amount: tx.amount, category: tx.category, type: tx.type, date: tx.date });
    else setForm(empty);
    setErrors({});
  }, [modal]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = 'Must be > 0';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const meta = CATEGORY_META[form.category];
    const data = { ...form, amount: parseFloat(form.amount), icon: meta.icon, color: meta.color };
    if (isEdit) editTransaction(tx.id, data);
    else addTransaction(data);
    closeModal();
  };

  const Field = ({ label, error, children }) => (
    <div style={{ marginBottom: 14 }}>
      <label className="label" style={{ display: 'block', marginBottom: 5 }}>{label}</label>
      {children}
      {error && <p style={{ fontSize: 11, color: 'var(--red)', marginTop: 4 }}>{error}</p>}
    </div>
  );

  return (
    <div className="fade-in" onClick={e => e.target === e.currentTarget && closeModal()} style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 200, padding: 20,
    }}>
      <div className="card scale-in" style={{ width: '100%', maxWidth: 440, padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
              {isEdit ? 'Edit Transaction' : 'New Transaction'}
            </h2>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
              {isEdit ? 'Update the details below' : 'Fill in the details to add'}
            </p>
          </div>
          <button className="btn btn-icon" onClick={closeModal}><X size={17} /></button>
        </div>

        <form onSubmit={submit}>
          <Field label="Description" error={errors.description}>
            <input placeholder="e.g. Swiggy Order" value={form.description}
              onChange={e => set('description', e.target.value)}
              style={{ borderColor: errors.description ? 'var(--red)' : undefined }}
            />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Amount (₹)" error={errors.amount}>
              <input type="number" min="1" placeholder="0" value={form.amount}
                onChange={e => set('amount', e.target.value)}
                style={{ borderColor: errors.amount ? 'var(--red)' : undefined }}
              />
            </Field>
            <Field label="Date">
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)} />
            </Field>
          </div>

          <Field label="Type">
            <div style={{ display: 'flex', gap: 8 }}>
              {['expense', 'income'].map(t => (
                <button key={t} type="button" onClick={() => set('type', t)} style={{
                  flex: 1, padding: '8px 0', borderRadius: 8, border: '1px solid',
                  borderColor: form.type === t ? (t === 'income' ? 'var(--green)' : 'var(--red)') : 'var(--border)',
                  background: form.type === t ? (t === 'income' ? 'var(--green-bg)' : 'var(--red-bg)') : 'var(--bg-secondary)',
                  color: form.type === t ? (t === 'income' ? 'var(--green)' : 'var(--red)') : 'var(--text-sub)',
                  cursor: 'pointer', fontFamily: 'DM Sans', fontWeight: 600, fontSize: 13,
                  textTransform: 'capitalize', transition: 'all 0.15s',
                }}>{t}</button>
              ))}
            </div>
          </Field>

          <Field label="Category">
            <select value={form.category} onChange={e => set('category', e.target.value)}>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{CATEGORY_META[c].icon} {c}</option>
              ))}
            </select>
          </Field>

          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button type="button" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={closeModal}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
