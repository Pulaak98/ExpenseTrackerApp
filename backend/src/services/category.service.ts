import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryByName,
} from "../repositories/category.repository.js";
import { AppError } from "../utils/appError.js";

export const fetchCategories = (type?: "income" | "expense") => {
  return getCategories(type);
};

export const addCategory = async (name: string, type: "income" | "expense") => {
  const existing = await getCategoryByName(name, type);

  if (existing) {
    throw new Error(`${type} category already exists.`);
  }

  return createCategory(name, type);
};

export const editCategory = async (
  id: number,
  name: string,
  type: "income" | "expense",
) => {
  const existing = await getCategoryByName(name, type);

  if (existing && existing.id !== id) {
    throw new Error(`${type} category already exists.`);
  }
  return updateCategory(id, name, type);
};

export const removeCategory = async (id: number) => {
  return deleteCategory(id);
};
