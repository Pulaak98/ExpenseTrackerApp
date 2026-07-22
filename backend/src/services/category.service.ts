import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryByName,
} from "../repositories/category.repository.js";
import { AppError } from "../utils/appError.js";

export const fetchCategories = async () => {
  return getCategories();
};

export const addCategory = async (name: string) => {
  const existingCategory = await getCategoryByName(name);

  if (existingCategory) {
    throw new AppError("Category already exists", 409);
  }

  return await createCategory(name);
};

export const editCategory = async (id: number, name: string) => {
  const existingCategory = await getCategoryByName(name);

  if (existingCategory && existingCategory.id !== id) {
    throw new AppError("Category already exists", 409);
  }

  const updatedCategory = await updateCategory(id, name);

  if (!updatedCategory) {
    throw new AppError("Category not found", 404);
  }

  return updatedCategory;
};

export const removeCategory = async (id: number) => {
  return deleteCategory(id);
};
