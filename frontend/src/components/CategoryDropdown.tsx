import { useEffect, useState } from "react";
import { getCategories } from "../services/category.service";
import type { Category } from "../types/category";

interface CategoryDropdownProps {
  value: number;
  onChange: (value: number) => void;
}

function CategoryDropdown({
  value,
  onChange,
}: CategoryDropdownProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  if (loading) {
    return (
      <select disabled className="w-full rounded-lg border p-2">
        <option>Loading...</option>
      </select>
    );
  }

  return (
    <select
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full rounded-lg border border-slate-300 p-2 focus:border-emerald-500 focus:outline-none"
    >
      <option value={0}>Select Category</option>

      {categories.map((category) => (
        <option key={category.id} value={category.id}>
          {category.name}
        </option>
      ))}
    </select>
  );
}

export default CategoryDropdown;