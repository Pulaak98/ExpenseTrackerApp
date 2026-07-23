export interface Income {
  id: number;
  title: string;
  amount: string;
  income_date: string;
  category: string;
  category_id: number;
}

export interface IncomeInput {
  title: string;
  amount: number;
  category_id: number;
  income_date: string;
}