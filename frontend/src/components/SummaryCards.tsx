import type { Summary } from "../types/summary";

interface Props {
  summary: Summary;
  categoryCount: number;
}

function SummaryCards({ summary, categoryCount }: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-5">
      <div className="rounded-xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">Income</p>

        <h2 className="mt-2 text-3xl font-bold text-green-600">
          ৳{summary.totalIncome.toLocaleString()}
        </h2>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">Expenses</p>

        <h2 className="mt-2 text-3xl font-bold text-red-600">
          ৳{summary.totalExpenses.toLocaleString()}
        </h2>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">Balance</p>

        <h2 className="mt-2 text-3xl font-bold text-blue-600">
          ৳{summary.balance.toLocaleString()}
        </h2>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">Income Entries</p>

        <h2 className="mt-2 text-3xl font-bold">{summary.incomeCount}</h2>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <p className="text-sm text-slate-500">Categories</p>

        <h2 className="mt-2 text-3xl font-bold">{categoryCount}</h2>
      </div>
    </div>
  );
}

export default SummaryCards;
