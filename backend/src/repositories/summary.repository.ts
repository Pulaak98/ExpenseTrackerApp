import { db } from "../config/db.js";

export const getMonthlySummary = async () => {
  const start = new Date();
  start.setDate(1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);

  const expenseSummary = await db
    .selectFrom("expenses")
    .select((eb) => [
      eb.fn.sum("amount").as("totalExpenses"),
      eb.fn.count("id").as("expenseCount"),
    ])
    .where("expense_date", ">=", start.toISOString().split("T")[0])
    .where("expense_date", "<", end.toISOString().split("T")[0])
    .executeTakeFirst();

  const incomeSummary = await db
    .selectFrom("incomes")
    .select((eb) => [
      eb.fn.sum("amount").as("totalIncome"),
      eb.fn.count("id").as("incomeCount"),
    ])
    .where("income_date", ">=", start.toISOString().split("T")[0])
    .where("income_date", "<", end.toISOString().split("T")[0])
    .executeTakeFirst();

  const categorySummary = await db
    .selectFrom("expenses")
    .innerJoin(
      "categories",
      "expenses.category_id",
      "categories.id"
    )
    .select((eb) => [
      "categories.name as category",
      eb.fn.sum("expenses.amount").as("total"),
    ])
    .groupBy("categories.name")
    .execute();

  const totalIncome = Number(incomeSummary?.totalIncome ?? 0);
  const totalExpenses = Number(expenseSummary?.totalExpenses ?? 0);

  return {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    incomeCount: Number(incomeSummary?.incomeCount ?? 0),
    expenseCount: Number(expenseSummary?.expenseCount ?? 0),
    categorySummary: categorySummary.map((c) => ({
      category: c.category,
      total: Number(c.total),
    })),
  };
};