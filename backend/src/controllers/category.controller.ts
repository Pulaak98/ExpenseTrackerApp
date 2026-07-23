import { Request, Response } from "express";

import {
  fetchCategories,
  addCategory,
  editCategory,
  removeCategory,
} from "../services/category.service.js";

import { asyncHandler } from "../utils/asyncHandler.js";

export const getAllCategories = asyncHandler(async (req, res) => {
  const type = req.query.type as
    | "income"
    | "expense"
    | undefined;

  const categories = await fetchCategories(type);

  res.json(categories);
});

export const createNewCategory = asyncHandler(async (req, res) => {
  const category = await addCategory(
    req.body.name,
    req.body.type
  );

  res.status(201).json(category);
});

export const updateExistingCategory = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  const category = await editCategory(
    id,
    req.body.name,
    req.body.type
  );

  res.json(category);
});
export const deleteExistingCategory = asyncHandler(
  async (req, res) => {
    const id = Number(req.params.id);

    await removeCategory(id);

    res.status(204).send();
  }
);