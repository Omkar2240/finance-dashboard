# Finance Dashboard

A personal finance tracking dashboard built with Next.js 16 and React 19. Track your income, expenses and see where your money goes.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Features

- **Dashboard Overview** - See your total balance, income and expenses at a glance
- **Transaction Management** - Add, edit and delete transactions (admin only)
- **Charts & Visualizations** - Balance trend line chart and spending breakdown pie chart
- **Dark Mode** - Toggle between light, dark and system themes
- **Data Persistance** - All data saved to local storage automaticaly
- **Export Data** - Download your transactions as CSV or JSON
- **Advanced Filtering** - Filter by date range, category, type and search
- **Grouping** - Group transactions by category, type or month
- **Role Based Access** - Admin and viewer roles with diffrent permissions

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui components
- Recharts for charts
- Zustand for state managment
- next-themes for dark mode

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Instalation

1. Clone the repo

```bash
git clone https://github.com/omkar2240/finance-dashboard.git
cd finance-dashboard/finance-dashboard-ui
```

2. Install dependancies

```bash
pnpm install
```

3. Run development server

```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/
│   ├── dashboard/       # Dashboard specific components
│   ├── transactions/    # Transaction table and forms
│   └── ui/              # shadcn ui components
├── data/                # Mock data
├── lib/                 # Utility functions and API
├── providers/           # React context providers
├── store/               # Zustand stores
└── types/               # TypeScript type defintions
```

## Key Components

### Dashboard

- `SummaryCard` - Displays balance, income, expense totals
- `BalanceTrendChart` - Line chart showing balance over time
- `SpendingBreakdownChart` - Pie chart of expenses by category
- `InsightsSection` - AI generated insights (coming soon)

### Transactions

- `TransactionsTable` - Main table with sorting, filtering, grouping
- `TransactionFormDialog` - Add/edit transaction modal
- `DeleteConfirmDialog` - Confirmation before deleting

## Usage

### Adding Transactions

1. Make sure your in Admin mode (toggle in sidebar)
2. Click "Add Transaction" button
3. Fill in the details and save

### Exporting Data

1. Go to transactions section
2. Apply any filters you want
3. Click "Export" dropdown
4. Choose CSV or JSON format

### Filtering & Grouping

- Use the search box to find specific transactions
- Filter by type (income/expense) or category
- Select date range (week, month, quarter, year)
- Group by category, type or month to see subtotals

## Configuration

The app uses local storage for data persistance. Data is stored under these keys:

- `finance-transactions` - All transaction data
- `finance-role` - Current user role (admin/viewer)

To reset to mock data, you can clear local storage or use the reset function in the store.

## Scripts

| Command       | Desription              |
| ------------- | ----------------------- |
| `pnpm dev`    | Start dev server        |
| `pnpm build`  | Build for production    |
| `pnpm start`  | Start production server |
| `pnpm lint`   | Run Biome linter        |
| `pnpm format` | Format code with Biome  |

## Known Issues

- Charts might flicker on first load due to hydration (working on fix)
- Date range filter uses current date, so mock data might not show for "Last Week"

## Roadmap

- [ ] Add recurirng transactions
- [ ] Budget tracking and alerts
- [ ] Import from CSV/bank statements
- [ ] Multi currency support
- [ ] Mobile app with React Native

## Contributing

Pull requests are welcome! For major changes please open an issue first to disucss what you would like to change.

## License

MIT

---

Made with ☕ and lots of debugging
