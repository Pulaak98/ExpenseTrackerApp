import { Generated } from "kysely";

export interface CategoryTable {
  id: Generated<number>;
  name: string;
}

export interface ExpenseTable {
  id: Generated<number>;
  title: string;
  amount: number;
  category_id: number;
  expense_date: Date;
}

export interface Database {
  categories: CategoryTable;
  expenses: ExpenseTable;
}