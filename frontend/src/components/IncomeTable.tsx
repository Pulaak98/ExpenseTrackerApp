import type { Income } from "../types/income";

interface Props {
  incomes: Income[];
  onEdit: (income: Income) => void;
  onDelete: (id: number) => void;
}

function IncomeTable({ incomes, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-4">
        <h2 className="text-lg font-semibold">Recent Income</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-3 text-left">Title</th>

              <th className="px-6 py-3 text-left">Category</th>

              <th className="px-6 py-3 text-right">Amount</th>

              <th className="px-6 py-3 text-left">Date</th>

              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {incomes.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center">
                  No income found.
                </td>
              </tr>
            ) : (
              incomes.map((income) => (
                <tr key={income.id} className="border-t">
                  <td className="px-6 py-4">{income.title}</td>

                  <td className="px-6 py-4">{income.category}</td>

                  <td className="px-6 py-4 text-right font-semibold text-emerald-600">
                    ৳{Number(income.amount).toFixed(2)}
                  </td>

                  <td className="px-6 py-4">
                    {new Date(income.income_date).toLocaleDateString()}
                  </td>

                  <td className="space-x-3 px-6 py-4 text-center">
                    <button
                      onClick={() => onEdit(income)}
                      className="rounded bg-blue-100 px-3 py-1"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(income.id)}
                      className="rounded bg-red-100 px-3 py-1"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default IncomeTable;
