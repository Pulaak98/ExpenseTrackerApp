import type { Expense } from "../types/expense";

interface ExpenseTableProps {
  expenses: Expense[];
}

function ExpenseTable({ expenses }: ExpenseTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200">
      <table className="min-w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-3 text-left">Title</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3 text-left">Date</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-8 text-center text-slate-500">
                No expenses found.
              </td>
            </tr>
          ) : (
            expenses.map((expense) => (
              <tr key={expense.id} className="border-t">
                <td className="px-4 py-3">{expense.title}</td>

                <td className="px-4 py-3">{expense.category}</td>

                <td className="px-4 py-3 text-right font-semibold">
                  ৳{Number(expense.amount).toLocaleString()}
                </td>

                <td className="px-4 py-3">
                  {new Date(expense.expense_date).toLocaleDateString()}
                </td>

                <td className="px-4 py-3 text-center space-x-3">
                  <button className="text-blue-600">Edit</button>

                  <button className="text-red-600">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseTable;
