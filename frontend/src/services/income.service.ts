import { api } from "../api/api";

import type {
  Income,
  IncomeInput,
} from "../types/income";

export const getIncomes = () =>
  api<Income[]>("/incomes");

export const createIncome = (
  income: IncomeInput,
) =>
  api<Income>("/incomes", {
    method: "POST",
    body: JSON.stringify(income),
  });

export const updateIncome = (
  id: number,
  income: IncomeInput,
) =>
  api<Income>(`/incomes/${id}`, {
    method: "PUT",
    body: JSON.stringify(income),
  });

export const deleteIncome = (id: number) =>
  api(`/incomes/${id}`, {
    method: "DELETE",
  });