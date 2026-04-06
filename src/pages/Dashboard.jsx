import useStore from '../store/useStore';
import { getSummary } from '../utils/finance';
import SummaryCards from '../components/SummaryCards';
import BalanceTrendChart from '../components/BalanceTrendChart';
import CategoryChart from '../components/CategoryChart';
import RecentTransactions from '../components/RecentTransactions';

export default function Dashboard() {
  const { transactions } = useStore();
  const summary = getSummary(transactions);
  // Sort by date desc for recent
  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <SummaryCards summary={summary} />

      <div style={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: 18 }}>
        <BalanceTrendChart transactions={transactions} />
        <CategoryChart transactions={transactions} />
      </div>

      <RecentTransactions transactions={sorted} />
    </div>
  );
}
