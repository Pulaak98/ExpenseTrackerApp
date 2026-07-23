import { api } from "../api/api";
import type { ReportResponse } from "../types/report";

export const getReports = () =>
  api<ReportResponse>("/reports");