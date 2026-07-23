export interface MonthlyReport {
  month: string;
  income: number;
  expense: number;
  saving: number;
}

export interface CategoryReport {
  category: string;
  total: number;
}

export interface ReportResponse {
  monthly: MonthlyReport[];
  expenseCategories: CategoryReport[];
  incomeCategories: CategoryReport[];
}