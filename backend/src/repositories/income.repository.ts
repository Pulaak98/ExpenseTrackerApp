import { db } from "../config/db.js";
import { IncomeInput } from "../types/income.js";

export const getIncomes = async () => {
  return db
    .selectFrom("incomes")
    .innerJoin("categories", "incomes.category_id", "categories.id")
    .select([
      "incomes.id",
      "incomes.title",
      "incomes.amount",
      "incomes.income_date",
      "incomes.category_id",
      "categories.name as category",
    ])
    .orderBy("incomes.income_date", "desc")
    .execute();
};

export const createIncome = async (income: IncomeInput) => {
  return db
    .insertInto("incomes")
    .values(income)
    .returningAll()
    .executeTakeFirst();
};

export const updateIncome = async (
  id: number,
  income: IncomeInput,
) => {
  return db
    .updateTable("incomes")
    .set(income)
    .where("id", "=", id)
    .returningAll()
    .executeTakeFirst();
};

export const deleteIncome = async (id: number) => {
  return db
    .deleteFrom("incomes")
    .where("id", "=", id)
    .returningAll()
    .executeTakeFirst();
};