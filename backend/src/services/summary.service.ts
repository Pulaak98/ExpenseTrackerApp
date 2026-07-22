import { getMonthlySummary } from "../repositories/summary.repository.js";

export const fetchMonthlySummary = async (
  year: number,
  month: number
) => {
  return await getMonthlySummary(year, month);
};