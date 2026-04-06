import { useEffect } from 'react';
import useStore from './store/useStore';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TransactionModal from './components/TransactionModal';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';

const PAGES = { dashboard: Dashboard, transactions: Transactions, insights: Insights };

export default function App() {
  const { activePage, modal, theme } = useStore();
  const Page = PAGES[activePage] || Dashboard;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)', transition: 'background 0.25s' }}>
      <Sidebar />

      <div style={{ marginLeft: 228, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <main style={{ flex: 1 }}>
          <Page key={activePage} />
        </main>
      </div>

      {modal && <TransactionModal />}
    </div>
  );
}
