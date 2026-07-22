import { z } from "zod";

export const createExpenseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(100),

  amount: z.coerce.number().positive("Amount must be greater than 0"),

  category_id: z.coerce.number().int().positive(),

  expense_date: z.coerce
    .date()
    .max(new Date(), "Expense date cannot be in the future"),
});

export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
