import { db } from "../config/db.js";
import { ExpenseInput } from "../types/expense.js";

export const getExpenses = async () => {
  return db
    .selectFrom("expenses")
    .innerJoin("categories", "categories.id", "expenses.category_id")
    .select([
      "expenses.id",
      "expenses.title",
      "expenses.amount",
      "expenses.expense_date",
      "categories.name as category",
    ])
    .orderBy("expenses.expense_date", "desc")
    .execute();
};


export const createExpense = async (expense: ExpenseInput) => {
  return db
    .insertInto("expenses")
    .values(expense)
    .returningAll()
    .executeTakeFirst();
};

export const updateExpense = async (id: number, expense: ExpenseInput) => {
  return db
    .updateTable("expenses")
    .set(expense)
    .where("id", "=", id)
    .returningAll()
    .executeTakeFirst();
};

export const deleteExpense = async (id: number) => {
  return db
    .deleteFrom("expenses")
    .where("id", "=", id)
    .returningAll()
    .executeTakeFirst();
};
