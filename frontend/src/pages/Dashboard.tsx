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
import CategoryForm from "../components/CategoryForm";
import type { Income } from "../types/income";
import IncomeForm from "../components/IncomeForm";
import { deleteIncome, getIncomes } from "../services/income.service";
import IncomeTable from "../components/IncomeTable";
import type { ReportResponse } from "../types/report";
import { getReports } from "../services/report.service";
import IncomeCategoryChart from "../components/IncomeCategoryChart";
import SavingsChart from "../components/SavingsChart";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import ExpenseCategoryChart from "../components/ExpenseCategoryChart";


function Dashboard() {
  const [expenseCategories, setExpenseCategories] = useState<Category[]>([]);
  const [incomeCategories, setIncomeCategories] = useState<Category[]>([]);

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);

  const [selectedIncome, setSelectedIncome] = useState<Income | null>(null);

  const [summary, setSummary] = useState<Summary>({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    incomeCount: 0,
    expenseCount: 0,
    categorySummary: [],
  });

  const [reports, setReports] = useState<ReportResponse>({
    monthly: [],
    expenseCategories: [],
    incomeCategories: [],
  });

  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

  const loadDashboard = async () => {
    try {
      const [
        expenseCategoriesData,
        incomeCategoriesData,
        expensesData,
        incomesData,
        summaryData,
        reportsData,
      ] = await Promise.all([
        getCategories("expense"),
        getCategories("income"),
        getExpenses(),
        getIncomes(),
        getSummary(),
        getReports(),
      ]);

      setExpenseCategories(expenseCategoriesData);
      setIncomeCategories(incomeCategoriesData);

      setExpenses(expensesData);
      setIncomes(incomesData);

      setSummary(summaryData);

      setReports(reportsData);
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

  const handleDeleteIncome = async (id: number) => {
    if (!window.confirm("Delete income?")) return;

    try {
      await deleteIncome(id);

      setIncomes((prev) => prev.filter((i) => i.id !== id));

      await loadDashboard();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-7xl space-y-6 p-6">
        <SummaryCards
          summary={summary}
          categoryCount={expenseCategories.length + incomeCategories.length}
        />
        <CategoryForm
          categories={[...expenseCategories, ...incomeCategories]}
          refresh={loadDashboard}
        />
        <ExpenseForm
          categories={expenseCategories}
          selectedExpense={selectedExpense}
          clearSelectedExpense={() => setSelectedExpense(null)}
          onExpenseSaved={loadDashboard}
        />

        <IncomeForm
          categories={incomeCategories}
          selectedIncome={selectedIncome}
          clearSelectedIncome={() => setSelectedIncome(null)}
          onIncomeSaved={loadDashboard}
        />

        <ExpenseTable
          expenses={expenses}
          onEdit={setSelectedExpense}
          onDelete={handleDeleteExpense}
        />
        <IncomeTable
          incomes={incomes}
          onEdit={setSelectedIncome}
          onDelete={handleDeleteIncome}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <ExpensePieChart data={summary.categorySummary} />

          <ExpenseCategoryChart data={reports.expenseCategories} />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <IncomeExpenseChart data={reports.monthly} />

          <SavingsChart data={reports.monthly} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <IncomeCategoryChart data={reports.incomeCategories} />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
