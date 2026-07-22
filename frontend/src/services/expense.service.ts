import { api } from "../api/api";
import type { Expense, ExpenseInput } from "../types/expense";

export const getExpenses = () => api<Expense[]>("/expenses");

export const createExpense = (expense: ExpenseInput) =>
  api<Expense>("/expenses", {
    method: "POST",
    body: JSON.stringify(expense),
  });

export const updateExpense = (id: number, expense: ExpenseInput) =>
  api<Expense>(`/expenses/${id}`, {
    method: "PUT",
    body: JSON.stringify(expense),
  });

export const deleteExpense = (id: number) =>
  api(`/expenses/${id}`, {
    method: "DELETE",
  });
