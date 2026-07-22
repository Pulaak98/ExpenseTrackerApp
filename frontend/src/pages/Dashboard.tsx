import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";

import { getCategories } from "../services/category.service";
import { getExpenses } from "../services/expense.service";

import type { Category } from "../types/category";
import type { Expense } from "../types/expense";

function Dashboard() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadExpenses = async () => {
    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadCategories();
    loadExpenses();
  }, []);

  const handleExpenseAdded = async () => {
    await loadExpenses();
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-7xl space-y-6 p-6">
        <SummaryCards />

        <ExpenseForm
          categories={categories}
          onExpenseAdded={handleExpenseAdded}
        />

        <ExpenseTable expenses={expenses} />
      </main>
    </div>
  );
}

export default Dashboard;