import { Router } from "express";

import {
  getAllExpenses,
  createNewExpense,
  updateExistingExpense,
  deleteExistingExpense,
} from "../controllers/expense.controller.js";

import { validate } from "../middlewares/validate.middleware.js";
import { createExpenseSchema } from "../validations/expense.validation.js";

const router = Router();

router.get("/", getAllExpenses);

router.post(
  "/",
  validate(createExpenseSchema),
  createNewExpense
);

router.put(
  "/:id",
  validate(createExpenseSchema),
  updateExistingExpense
);

router.delete(
  "/:id",
  deleteExistingExpense
);

export default router;