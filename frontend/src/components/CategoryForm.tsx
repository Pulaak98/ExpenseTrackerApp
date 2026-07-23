import { useState } from "react";

import { createCategory, deleteCategory } from "../services/category.service";

import type { Category } from "../types/category";

interface Props {
  categories: Category[];
  refresh: () => Promise<void>;
}

function CategoryForm({ categories, refresh }: Props) {
  const [name, setName] = useState("");
  const [type, setType] = useState<"expense" | "income">("expense");

  const addCategory = async () => {
    if (!name.trim()) return;

    try {
      await createCategory(name, type);

      setName("");

      await refresh();
    } catch (err) {
      console.error(err);
      alert("Failed to create category");
    }
  };

  const removeCategory = async (id: number) => {
    if (!window.confirm("Delete category?")) return;

    try {
      await deleteCategory(id);

      await refresh();
    } catch (err) {
      console.error(err);
      alert("Cannot delete category that has expenses.");
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold">Income & Expense Categories</h2>

      <div className="mb-6 flex gap-3">
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "expense" | "income")}
          className="rounded-lg border border-slate-300 p-3"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New Category"
          className="flex-1 rounded-lg border border-slate-300 p-3"
        />

        <button
          onClick={addCategory}
          className="rounded-lg bg-emerald-600 px-6 text-white hover:bg-emerald-700"
        >
          Add
        </button>
      </div>

      <div className="space-y-2">
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
          >
            <div>
              <p className="font-medium">{category.name}</p>

              <p className="text-xs text-slate-500 capitalize">
                {category.type}
              </p>
            </div>

            <button
              onClick={() => removeCategory(category.id)}
              className="rounded bg-red-100 px-3 py-1 text-red-700 hover:bg-red-200"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryForm;
