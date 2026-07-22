import type { Summary } from "../types/summary";

interface SummaryCardsProps {
  summary: Summary;
  categoryCount: number;
}

function SummaryCards({
  summary,
  categoryCount,
}: SummaryCardsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-medium text-slate-500">
          Total Expenses
        </h2>

        <p className="mt-3 text-4xl font-bold text-emerald-600">
          ৳{summary.totalExpenses.toLocaleString()}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-medium text-slate-500">
          Expense Count
        </h2>

        <p className="mt-3 text-4xl font-bold text-slate-800">
          {summary.expenseCount}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-medium text-slate-500">
          Categories
        </h2>

        <p className="mt-3 text-4xl font-bold text-slate-800">
          {categoryCount}
        </p>
      </div>
    </div>
  );
}

export default SummaryCards;