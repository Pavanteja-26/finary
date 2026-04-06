import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TRANSACTIONS_DATA } from '../data/mockData';

const defaultFilters = {
  search: '', type: 'all', category: 'all',
  sortBy: 'date', sortDir: 'desc', dateFrom: '', dateTo: '',
};

const useStore = create(
  persist(
    (set, get) => ({
      theme: 'light',
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        set({ theme: next });
      },

      role: 'admin',
      setRole: (role) => set({ role }),

      transactions: TRANSACTIONS_DATA,
      addTransaction: (tx) =>
        set(s => ({ transactions: [{ ...tx, id: `t${Date.now()}` }, ...s.transactions] })),
      editTransaction: (id, updates) =>
        set(s => ({ transactions: s.transactions.map(t => t.id === id ? { ...t, ...updates } : t) })),
      deleteTransaction: (id) =>
        set(s => ({ transactions: s.transactions.filter(t => t.id !== id) })),

      filters: defaultFilters,
      setFilter: (k, v) => set(s => ({ filters: { ...s.filters, [k]: v } })),
      resetFilters: () => set({ filters: defaultFilters }),

      activePage: 'dashboard',
      setActivePage: (page) => set({ activePage: page }),

      modal: null,
      openModal: (modal) => set({ modal }),
      closeModal: () => set({ modal: null }),

      getFiltered: () => {
        const { transactions, filters } = get();
        let r = [...transactions];
        if (filters.search) {
          const q = filters.search.toLowerCase();
          r = r.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
        }
        if (filters.type !== 'all') r = r.filter(t => t.type === filters.type);
        if (filters.category !== 'all') r = r.filter(t => t.category === filters.category);
        if (filters.dateFrom) r = r.filter(t => t.date >= filters.dateFrom);
        if (filters.dateTo) r = r.filter(t => t.date <= filters.dateTo);
        r.sort((a, b) => {
          let d = 0;
          if (filters.sortBy === 'date') d = a.date.localeCompare(b.date);
          else if (filters.sortBy === 'amount') d = a.amount - b.amount;
          else if (filters.sortBy === 'description') d = a.description.localeCompare(b.description);
          return filters.sortDir === 'asc' ? d : -d;
        });
        return r;
      },
    }),
    {
      name: 'finary-store',
      partialize: s => ({ transactions: s.transactions, role: s.role, theme: s.theme }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme) document.documentElement.setAttribute('data-theme', state.theme);
      },
    }
  )
);

export default useStore;
