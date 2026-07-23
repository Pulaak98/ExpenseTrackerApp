import { Generated } from "kysely";

export interface CategoryTable {
  id: Generated<number>;
  name: string;
  type: "income" | "expense";
}

export interface ExpenseTable {
  id: Generated<number>;
  title: string;
  amount: number;
  category_id: number;
  expense_date: string;
}

export interface IncomeTable {
  id: Generated<number>;
  title: string;
  amount: number;
  category_id: number;
  income_date: string;
}

export interface Database {
  categories: CategoryTable;
  expenses: ExpenseTable;
  incomes: IncomeTable;
}
