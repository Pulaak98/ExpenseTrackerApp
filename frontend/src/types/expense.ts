export interface Expense {
  id: number;
  title: string;
  amount: string;
  expense_date: string;
  category: string;
}

export interface ExpenseInput {
  title: string;
  amount: number;
  category_id: number;
  expense_date: string;
}