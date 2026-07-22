import { api } from "../api/api";
import type { Category } from "../types/category";

export const getCategories = () => {
  return api<Category[]>("/categories");
};