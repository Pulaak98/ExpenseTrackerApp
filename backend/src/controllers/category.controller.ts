import { Request, Response } from "express";

import {
  fetchCategories,
  addCategory,
  editCategory,
  removeCategory,
} from "../services/category.service.js";

import { asyncHandler } from "../utils/asyncHandler.js";

export const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await fetchCategories();

  res.json(categories);
});

export const createNewCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;

  const category = await addCategory(name);

  res.status(201).json(category);
});

export const updateExistingCategory = asyncHandler(
  async (req, res) => {
    const id = Number(req.params.id);

    const { name } = req.body;

    const category = await editCategory(id, name);

    res.json(category);
  }
);

export const deleteExistingCategory = asyncHandler(
  async (req, res) => {
    const id = Number(req.params.id);

    await removeCategory(id);

    res.status(204).send();
  }
);