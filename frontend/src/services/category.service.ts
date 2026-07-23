import { api } from "../api/api";
import type { Category } from "../types/category";

export const getCategories = (type?: "income" | "expense") => {
  const endpoint = type ? `/categories?type=${type}` : "/categories";

  return api<Category[]>(endpoint);
};

export const createCategory = (name: string, type: "income" | "expense") => {
  return api<Category>("/categories", {
    method: "POST",
    body: JSON.stringify({
      name,
      type,
    }),
  });
};

export const updateCategory = (
  id: number,
  name: string,
  type: "income" | "expense",
) => {
  return api<Category>(`/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      name,
      type,
    }),
  });
};

export const deleteCategory = (id: number) =>
  api(`/categories/${id}`, {
    method: "DELETE",
  });
