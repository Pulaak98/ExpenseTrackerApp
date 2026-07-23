import {
  getMonthlyReport,
  getExpenseCategoryReport,
  getIncomeCategoryReport,
} from "../repositories/report.repository.js";

export const fetchReports = async () => {
  const monthly = await getMonthlyReport();

  const expenseCategories = await getExpenseCategoryReport();

  const incomeCategories = await getIncomeCategoryReport();

  return {
    monthly,
    expenseCategories,
    incomeCategories,
  };
};