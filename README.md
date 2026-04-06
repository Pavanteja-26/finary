# 🏦 Finary — Finance Dashboard

A clean, modern finance dashboard built with **React + Tailwind CSS + Recharts**, featuring dark mode, role-based UI, data persistence, and export functionality.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ installed
- npm v9+

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Folder Structure

```
finance-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx           # Navigation + role switcher + theme toggle
│   │   ├── Header.jsx            # Page header + export + add button
│   │   ├── SummaryCards.jsx      # Balance / Income / Expense cards
│   │   ├── BalanceTrendChart.jsx # Area chart — income vs expenses over time
│   │   ├── CategoryChart.jsx     # Donut chart — spending by category
│   │   ├── RecentTransactions.jsx# Latest 7 transactions widget
│   │   └── TransactionModal.jsx  # Add / Edit transaction modal
│   ├── pages/
│   │   ├── Dashboard.jsx         # Main overview page
│   │   ├── Transactions.jsx      # Full transaction list with filters
│   │   └── Insights.jsx          # Analytics, comparisons, alerts
│   ├── store/
│   │   └── useStore.js           # Zustand global state + localStorage persistence
│   ├── data/
│   │   └── mockData.js           # 73 seeded mock transactions (6 months)
│   ├── utils/
│   │   └── finance.js            # Formatters, grouping, CSV/JSON export helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                 # CSS variables, dark mode, animations
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## ✨ Features

### Dashboard Overview
- **3 summary cards** — Net Balance, Total Income, Total Expenses with trend badges
- **Balance Trend** area chart (switchable: Income / Expenses / Net / All) over 6 months
- **Spending Breakdown** donut chart with mini progress bars per category
- **Recent Transactions** widget linking to the full list

### Transactions Page
- Full sortable table (click column headers to sort)
- **Search** across description and category
- **Filter panel** — by Type, Category, Date From/To
- Active filter indicator + one-click clear
- Live summary bar (count, income total, expense total)
- **Admin role**: Edit and Delete actions per row (with delete confirmation)
- **Viewer role**: Read-only, no action buttons

### Insights Page
- 4 insight cards: Top Spending Category, Savings Rate, Expense Trend, This Month Net
- **Monthly Comparison** grouped bar chart (income vs expenses)
- **Category Analysis** table with percentage share bars
- Smart **Spending Alert** banner when expenses spike >15% month-over-month

### Role-Based UI
Switch roles from the sidebar:
| Role   | Dashboard | Transactions | Add/Edit/Delete |
|--------|-----------|--------------|-----------------|
| Admin  | ✓         | ✓            | ✓               |
| Viewer | ✓         | ✓ (read only)| ✗               |

### Dark Mode
Toggle between light and dark theme via the sidebar button. Preference is saved to localStorage.

### Data Persistence
All transactions and role/theme preference are persisted to **localStorage** via Zustand `persist` middleware. Data survives page refreshes.

### Export
- **CSV** — download all transactions as a spreadsheet-compatible file
- **JSON** — download raw structured data

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS v4 | Utility-first styling (via @tailwindcss/vite) |
| Zustand | State management with localStorage persistence |
| Recharts | Charts (AreaChart, BarChart, PieChart) |
| Lucide React | Icon library |
| date-fns | Date formatting & manipulation |

---

## 💡 Design Decisions

- **CSS variables** for theming — light/dark mode with zero duplication
- **DM Sans + DM Mono** fonts for a clean, modern aesthetic
- **Minimal Tailwind** — mostly custom CSS variables for consistency; Tailwind used for reset/base
- **Zustand over Redux** — simpler API, built-in persistence middleware, less boilerplate
- **Mock data seeded** across 6 months with realistic Indian transactions (salaries, Swiggy, Uber, etc.)
- **Graceful empty states** for search/filter with no results
- **Confirmation modal** before destructive delete actions

---

## 📝 Assumptions Made

1. INR (₹) currency used throughout
2. No backend — all data is client-side (localStorage)
3. Role switching is a demo toggle, not authenticated
4. "Investment" category counted as expense (money going out)
5. Trend percentages on summary cards are static indicators (mock data is seeded, not live)
