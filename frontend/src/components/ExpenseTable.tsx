import type { Expense } from "../types/expense";

interface ExpenseTableProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => void;
}

function ExpenseTable({
  expenses,
  onEdit,
  onDelete,
}: ExpenseTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-800">
          Recent Expenses
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-600">
                Title
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-600">
                Category
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-slate-600">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-600">
                Date
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {expenses.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-10 text-center text-slate-500"
                >
                  No expenses found.
                </td>
              </tr>
            ) : (
              expenses.map((expense) => (
                <tr
                  key={expense.id}
                  className="hover:bg-slate-50"
                >
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {expense.title}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {expense.category}
                  </td>

                  <td className="px-6 py-4 text-right font-semibold text-slate-800">
                    ৳{Number(expense.amount).toFixed(2)}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {new Date(
                      expense.expense_date
                    ).toLocaleDateString()}
                  </td>

                  <td className="space-x-3 px-6 py-4 text-center">
                    <button
                      onClick={() => onEdit(expense)}
                      className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-100"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(expense.id)}
                      className="rounded-md bg-red-50 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-100"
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

export default ExpenseTable;