import {
  fetchIncomes,
  addIncome,
  editIncome,
  removeIncome,
} from "../services/income.service.js";

import { asyncHandler } from "../utils/asyncHandler.js";

export const getAllIncomes = asyncHandler(async (req, res) => {
  const incomes = await fetchIncomes();

  res.json(incomes);
});

export const createNewIncome = asyncHandler(async (req, res) => {
  const income = await addIncome(req.body);

  res.status(201).json(income);
});

export const updateExistingIncome = asyncHandler(
  async (req, res) => {
    const id = Number(req.params.id);

    const income = await editIncome(id, req.body);

    res.json(income);
  },
);

export const deleteExistingIncome = asyncHandler(
  async (req, res) => {
    const id = Number(req.params.id);

    await removeIncome(id);

    res.status(204).send();
  },
);