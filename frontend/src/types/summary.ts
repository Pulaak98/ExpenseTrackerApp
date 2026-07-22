export interface CategorySummary {
  category: string;
  total: number;
}

export interface Summary {
  totalExpenses: number;
  expenseCount: number;
  categorySummary: CategorySummary[];
}