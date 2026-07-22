import { Router } from "express";
import { getMonthlySummary } from "../controllers/summary.controller.js";

const router = Router();

router.get("/monthly", getMonthlySummary);

export default router;