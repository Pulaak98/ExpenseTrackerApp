import { asyncHandler } from "../utils/asyncHandler.js";
import { fetchMonthlySummary } from "../services/summary.service.js";

export const getMonthlySummary = asyncHandler(async (req, res) => {
  const currentDate = new Date();

  const year = Number(req.query.year) || currentDate.getFullYear();
  const month =
    Number(req.query.month) || currentDate.getMonth() + 1;

  const summary = await fetchMonthlySummary(year, month);

  res.json(summary);
});