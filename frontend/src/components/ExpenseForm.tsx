import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { createExpense, updateExpense } from "../services/expense.service";

import type { Category } from "../types/category";
import type { Expense, ExpenseInput } from "../types/expense";

interface ExpenseFormProps {
  categories: Category[];
  selectedExpense: Expense | null;
  clearSelectedExpense: () => void;
  onExpenseSaved: () => void;
}

function ExpenseForm({
  categories,
  selectedExpense,
  clearSelectedExpense,
  onExpenseSaved,
}: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseInput>({
    defaultValues: {
      expense_date: new Date().toISOString().split("T")[0],
    },
  });

  useEffect(() => {
    if (selectedExpense) {
      reset({
        title: selectedExpense.title,
        amount: Number(selectedExpense.amount),
        category_id: selectedExpense.category_id,
        expense_date: selectedExpense.expense_date.split("T")[0],
      });
    } else {
      reset({
        title: "",
        amount: 0,
        category_id: 0,
        expense_date: new Date().toISOString().split("T")[0],
      });
    }
  }, [selectedExpense, reset]);

  const onSubmit = async (data: ExpenseInput) => {
    try {
      if (selectedExpense) {
        await updateExpense(selectedExpense.id, data);
      } else {
        await createExpense(data);
      }

      reset({
        title: "",
        amount: 0,
        category_id: 0,
        expense_date: new Date().toISOString().split("T")[0],
      });

      clearSelectedExpense();
      onExpenseSaved();
    } catch (error) {
      console.error(error);
      alert(
        selectedExpense
          ? "Failed to update expense"
          : "Failed to create expense",
      );
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          {selectedExpense ? "Edit Expense" : "Add Expense"}
        </h2>

        {selectedExpense && (
          <button
            type="button"
            onClick={clearSelectedExpense}
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Cancel
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-4 md:grid-cols-2"
      >
        <div>
          <input
            type="text"
            placeholder="Title"
            className="w-full rounded-lg border border-slate-300 p-3"
            {...register("title", {
              required: "Title is required",
            })}
          />

          {errors.title && (
            <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
          )}
        </div>

        <div>
          <input
            type="number"
            min="1"
            step="0.01"
            placeholder="Amount"
            className="w-full rounded-lg border border-slate-300 p-3"
            {...register("amount", {
              required: "Amount is required",
              valueAsNumber: true,
            })}
          />

          {errors.amount && (
            <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>
          )}
        </div>

        <div>
          <select
            className="w-full rounded-lg border border-slate-300 p-3"
            {...register("category_id", {
              required: "Select a category",
              valueAsNumber: true,
            })}
          >
            <option value={0}>Select Category</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {errors.category_id && (
            <p className="mt-1 text-sm text-red-500">
              {errors.category_id.message}
            </p>
          )}
        </div>

        <div>
          <input
            type="date"
            className="w-full rounded-lg border border-slate-300 p-3"
            {...register("expense_date", {
              required: "Date is required",
            })}
          />

          {errors.expense_date && (
            <p className="mt-1 text-sm text-red-500">
              {errors.expense_date.message}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
          >
            {isSubmitting
              ? selectedExpense
                ? "Updating..."
                : "Saving..."
              : selectedExpense
                ? "Update Expense"
                : "Add Expense"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;
