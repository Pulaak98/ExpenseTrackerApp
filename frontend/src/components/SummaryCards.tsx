import { useEffect, useState } from "react";
import { getSummary } from "../services/summary.service";
import { getCategories } from "../services/category.service";
import type { Summary } from "../types/summary";

function SummaryCards() {
  const [summary, setSummary] = useState<Summary>({
    totalExpenses: 0,
    expenseCount: 0,
    categorySummary: [],
  });

  const [categoryCount, setCategoryCount] = useState(0);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const summaryData = await getSummary();
        const categories = await getCategories();

        setSummary(summaryData);
        setCategoryCount(categories.length);
      } catch (error) {
        console.error(error);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-3 mt-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-slate-500 text-sm font-medium">Total Expenses</h2>

        <p className="text-4xl font-bold text-emerald-600 mt-3">
          ৳{summary.totalExpenses.toLocaleString()}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-slate-500 text-sm font-medium">Expense Count</h2>

        <p className="text-4xl font-bold text-slate-800 mt-3">
          {summary.expenseCount}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-slate-500 text-sm font-medium">Categories</h2>

        <p className="text-4xl font-bold text-slate-800 mt-3">
          {categoryCount}
        </p>
      </div>
    </div>
  );
}

export default SummaryCards;
