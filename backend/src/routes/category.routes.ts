import { Router } from "express";

import {
  getAllCategories,
  createNewCategory,
  updateExistingCategory,
  deleteExistingCategory,
} from "../controllers/category.controller.js";

import { validate } from "../middlewares/validate.middleware.js";

import { createCategorySchema } from "../validations/category.validation.js";

const router = Router();

router.get("/", getAllCategories);

router.post("/", validate(createCategorySchema), createNewCategory);

router.put("/:id", validate(createCategorySchema), updateExistingCategory);

router.delete("/:id", deleteExistingCategory);

export default router;
