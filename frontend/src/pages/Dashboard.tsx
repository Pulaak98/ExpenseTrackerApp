import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";

import { getCategories } from "../services/category.service";
import { deleteExpense, getExpenses } from "../services/expense.service";
import { getSummary } from "../services/summary.service";

import type { Category } from "../types/category";
import type { Expense } from "../types/expense";
import type { Summary } from "../types/summary";
import ExpensePieChart from "../components/ExpensePieChart";
import MonthlyBarChart from "../components/ExpenseBarChart";
import CategoryForm from "../components/CategoryForm";

function Dashboard() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const [summary, setSummary] = useState<Summary>({
    totalExpenses: 0,
    expenseCount: 0,
    categorySummary: [],
  });

  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

  const loadDashboard = async () => {
    try {
      const [categoriesData, expensesData, summaryData] = await Promise.all([
        getCategories(),
        getExpenses(),
        getSummary(),
      ]);

      setCategories(categoriesData);
      setExpenses(expensesData);
      setSummary(summaryData);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleDeleteExpense = async (id: number) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      await deleteExpense(id);
      await loadDashboard();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-7xl space-y-6 p-6">
        <SummaryCards summary={summary} categoryCount={categories.length} />
        <CategoryForm categories={categories} refresh={loadDashboard} />
        <ExpenseForm
          categories={categories}
          selectedExpense={selectedExpense}
          clearSelectedExpense={() => setSelectedExpense(null)}
          onExpenseSaved={loadDashboard}
        />

        <ExpenseTable
          expenses={expenses}
          onEdit={setSelectedExpense}
          onDelete={handleDeleteExpense}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <ExpensePieChart data={summary.categorySummary} />

          <MonthlyBarChart data={summary.categorySummary} />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
