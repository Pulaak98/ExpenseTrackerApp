import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { createIncome, updateIncome } from "../services/income.service";

import type { Category } from "../types/category";
import type { Income, IncomeInput } from "../types/income";

interface Props {
  categories: Category[];
  selectedIncome: Income | null;

  clearSelectedIncome: () => void;

  onIncomeSaved: () => void;
}

function IncomeForm({
  categories,
  selectedIncome,
  clearSelectedIncome,
  onIncomeSaved,
}: Props) {
  const { register, handleSubmit, reset } = useForm<IncomeInput>({
    defaultValues: {
      income_date: new Date().toISOString().split("T")[0],
    },
  });

  useEffect(() => {
    if (selectedIncome) {
      reset({
        title: selectedIncome.title,
        amount: Number(selectedIncome.amount),
        category_id: selectedIncome.category_id,
        income_date: selectedIncome.income_date.split("T")[0],
      });
    }
  }, [selectedIncome]);

  const submit = async (data: IncomeInput) => {
    if (selectedIncome) {
      await updateIncome(selectedIncome.id, data);
    } else {
      await createIncome(data);
    }

    reset();

    clearSelectedIncome();

    onIncomeSaved();
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold">
        {selectedIncome ? "Edit Income" : "Add Income"}
      </h2>

      <form
        onSubmit={handleSubmit(submit)}
        className="grid gap-4 md:grid-cols-2"
      >
        <input
          placeholder="Title"
          className="rounded-lg border p-3"
          {...register("title")}
        />

        <input
          type="number"
          placeholder="Amount"
          className="rounded-lg border p-3"
          {...register("amount", {
            valueAsNumber: true,
          })}
        />

        <select
          className="rounded-lg border p-3"
          {...register("category_id", {
            valueAsNumber: true,
          })}
        >
          <option value={0}>Select Category</option>

          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="rounded-lg border p-3"
          {...register("income_date")}
        />

        <button className="rounded-lg bg-emerald-600 py-3 text-white md:col-span-2">
          {selectedIncome ? "Update Income" : "Add Income"}
        </button>
      </form>
    </div>
  );
}

export default IncomeForm;
