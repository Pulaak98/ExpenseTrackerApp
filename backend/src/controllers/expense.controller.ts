import { Request, Response } from "express";

import {
  fetchExpenses,
  addExpense,
  editExpense,
  removeExpense,
} from "../services/expense.service.js";

import { asyncHandler } from "../utils/asyncHandler.js";

export const getAllExpenses = asyncHandler(async (req, res) => {
  const expenses = await fetchExpenses();

  res.json(expenses);
});

export const createNewExpense = asyncHandler(async (req, res) => {
  const expense = await addExpense(req.body);

  res.status(201).json(expense);
});

export const updateExistingExpense = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  const expense = await editExpense(id, req.body);

  res.json(expense);
});

export const deleteExistingExpense = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  const expense = await removeExpense(id);

  res.json({
    success: true,
    deleted: expense,
  });
});
