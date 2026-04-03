import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";

export default function TransactionForm({ editData, setEditData }) {
  const { addTransaction, updateTransaction } = useStore();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    date: ""
  });

  const [error, setError] = useState("");

  // 🔹 Fill form when editing
  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || !form.category || !form.date) {
      setError("⚠️ All fields are required");
      return;
    }

    if (editData) {
      updateTransaction({ ...form, id: editData.id });
      setEditData(null);
    } else {
      addTransaction(form);
    }

    setForm({ amount: "", category: "", type: "expense", date: "" });
    setError("");
  };

  return (
    <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6">

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* ERROR */}
        {error && (
          <div className="text-red-500 text-sm font-medium">
            {error}
          </div>
        )}

        {/* INPUT GRID */}
        <div className="grid gap-4 md:grid-cols-2">

          {/* AMOUNT */}
          <input
            type="number"
            placeholder="Enter amount"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: +e.target.value })
            }
            className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* CATEGORY */}
          <input
            type="text"
            placeholder="Category (Food, Travel...)"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="p-3 border rounded-xl focus:ring-2 focus:ring-purple-400 outline-none"
          />

          {/* DATE */}
          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
            className="p-3 border rounded-xl"
          />

          {/* TYPE */}
          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className="p-3 border rounded-xl"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

        </div>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">

          <button
            type="submit"
            className={`flex-1 py-3 rounded-xl text-white font-semibold shadow-md transition ${
              editData
                ? "bg-green-500 hover:bg-green-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {editData ? "Update Transaction" : "Add Transaction"}
          </button>

          {editData && (
            <button
              type="button"
              onClick={() => {
                setEditData(null);
                setForm({
                  amount: "",
                  category: "",
                  type: "expense",
                  date: ""
                });
              }}
              className="flex-1 py-3 rounded-xl border hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          )}
        </div>

      </form>
    </div>
  );
}