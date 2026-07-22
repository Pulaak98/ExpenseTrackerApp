import { getCategoryById } from "../repositories/category.repository.js";
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../repositories/expense.repository.js";

import { ExpenseInput } from "../types/expense.js";
import { AppError } from "../utils/appError.js";

export const fetchExpenses = async () => {
  return await getExpenses();
};

export const addExpense = async (expense: ExpenseInput) => {
  const category = await getCategoryById(expense.category_id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return await createExpense(expense);
};

export const editExpense = async (id: number, expense: ExpenseInput) => {
  const updatedExpense = await updateExpense(id, expense);

  if (!updatedExpense) {
    throw new AppError("Expense not found", 404);
  }

  return updatedExpense;
};

export const removeExpense = async (id: number) => {
  const deletedExpense = await deleteExpense(id);

  if (!deletedExpense) {
    throw new AppError("Expense not found", 404);
  }

  return deletedExpense;
};
