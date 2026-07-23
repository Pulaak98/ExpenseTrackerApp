import { sql } from "kysely";
import { db } from "../config/db.js";

export const getMonthlyReport = async () => {
  const result = await sql<any[]>`
WITH months AS (
SELECT generate_series(
date_trunc('month', CURRENT_DATE) - interval '11 month',
date_trunc('month', CURRENT_DATE),
interval '1 month'
) AS month
),

income AS (
SELECT
date_trunc('month', income_date) AS month,
SUM(amount) AS income
FROM incomes
GROUP BY 1
),

expense AS (
SELECT
date_trunc('month', expense_date) AS month,
SUM(amount) AS expense
FROM expenses
GROUP BY 1
)

SELECT
to_char(months.month,'Mon') AS month,

COALESCE(income.income,0) AS income,

COALESCE(expense.expense,0) AS expense,

COALESCE(income.income,0)-COALESCE(expense.expense,0) AS saving

FROM months

LEFT JOIN income
ON months.month=income.month

LEFT JOIN expense
ON months.month=expense.month

ORDER BY months.month;
`.execute(db);

  return result.rows;
};

export const getExpenseCategoryReport = async () => {
  return db
    .selectFrom("expenses")
    .innerJoin("categories", "expenses.category_id", "categories.id")
    .select(({ fn }) => [
      "categories.name as category",
      fn.sum<number>("expenses.amount").as("total"),
    ])
    .groupBy("categories.name")
    .orderBy("total", "desc")
    .execute();
};

export const getIncomeCategoryReport = async () => {
  return db
    .selectFrom("incomes")
    .innerJoin("categories", "incomes.category_id", "categories.id")
    .select(({ fn }) => [
      "categories.name as category",
      fn.sum<number>("incomes.amount").as("total"),
    ])
    .groupBy("categories.name")
    .orderBy("total", "desc")
    .execute();
};