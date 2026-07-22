import { api } from "../api/api";
import type { Category } from "../types/category";

export const getCategories = () => api<Category[]>("/categories");

export const createCategory = (name: string) =>
  api<Category>("/categories", {
    method: "POST",
    body: JSON.stringify({ name }),
  });

export const deleteCategory = (id: number) =>
  api(`/categories/${id}`, {
    method: "DELETE",
  });
