export interface CategorySummary {
  category: string;
  total: number;
}

export interface Summary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;

  incomeCount: number;
  expenseCount: number;

  categorySummary: CategorySummary[];
}
