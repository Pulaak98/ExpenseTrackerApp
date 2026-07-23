import {
  getIncomes,
  createIncome,
  updateIncome,
  deleteIncome,
} from "../repositories/income.repository.js";

import { IncomeInput } from "../types/income.js";

export const fetchIncomes = () => getIncomes();

export const addIncome = (income: IncomeInput) =>
  createIncome(income);

export const editIncome = (
  id: number,
  income: IncomeInput,
) => updateIncome(id, income);

export const removeIncome = (id: number) =>
  deleteIncome(id);