import { db } from "../config/db.js";
import { sql } from "kysely";

export const getMonthlySummary = async (year: number, month: number) => {
  const startDate = new Date(year, month - 1, 1);

  const endDate = new Date(year, month, 1);

  const totals = await db
    .selectFrom("expenses")
    .select([
      sql<number>`COALESCE(SUM(amount),0)`.as("totalExpenses"),
      sql<number>`COUNT(*)`.as("expenseCount"),
    ])
    .where("expense_date", ">=", startDate)
    .where("expense_date", "<", endDate)
    .executeTakeFirst();

  const categorySummary = await db
    .selectFrom("expenses")
    .innerJoin("categories", "categories.id", "expenses.category_id")
    .select([
      "categories.name as category",
      sql<number>`SUM(expenses.amount)`.as("total"),
    ])
    .where("expense_date", ">=", startDate)
    .where("expense_date", "<", endDate)
    .groupBy("categories.name")
    .orderBy("total", "desc")
    .execute();

  return {
    totalExpenses: Number(totals?.totalExpenses ?? 0),
    expenseCount: Number(totals?.expenseCount ?? 0),
    categorySummary: categorySummary.map((item) => ({
      category: item.category,
      total: Number(item.total),
    })),
  };
};
