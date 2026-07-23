import { z } from "zod";

export const createIncomeSchema = z.object({
  title: z.string().trim().min(2).max(255),

  amount: z.number().positive(),

  category_id: z.number().positive(),

  income_date: z.string(),
});