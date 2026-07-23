import { asyncHandler } from "../utils/asyncHandler.js";
import { fetchReports } from "../services/report.service.js";

export const getReports = asyncHandler(async (req, res) => {
  const reports = await fetchReports();

  res.json(reports);
});