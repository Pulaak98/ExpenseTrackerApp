import { api } from "../api/api";
import type { Expense, ExpenseInput } from "../types/expense";

export const getExpenses = () => {
  return api<Expense[]>("/expenses");
};

export const createExpense = (expense: ExpenseInput) => {
  return api<Expense>("/expenses", {
    method: "POST",
    body: JSON.stringify(expense),
  });
};

export const updateExpense = (
  id: number,
  expense: ExpenseInput
) => {
  return api<Expense>(`/expenses/${id}`, {
    method: "PUT",
    body: JSON.stringify(expense),
  });
};

export const deleteExpense = (id: number) => {
  return api(`/expenses/${id}`, {
    method: "DELETE",
  });
};