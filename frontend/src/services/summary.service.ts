import { api } from "../api/api";
import type { Summary } from "../types/summary";


export const getSummary = () => {
  return api<Summary>("/summary/monthly");
};