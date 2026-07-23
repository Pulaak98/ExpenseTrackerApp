import { Router } from "express";

import {
  getAllIncomes,
  createNewIncome,
  updateExistingIncome,
  deleteExistingIncome,
} from "../controllers/income.controller.js";

import { validate } from "../middlewares/validate.middleware.js";
import { createIncomeSchema } from "../validations/income.validation.js";

const router = Router();

router.get("/", getAllIncomes);

router.post(
  "/",
  validate(createIncomeSchema),
  createNewIncome,
);

router.put(
  "/:id",
  validate(createIncomeSchema),
  updateExistingIncome,
);

router.delete("/:id", deleteExistingIncome);

export default router;