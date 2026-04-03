import { useState } from "react";
import { useStore } from "../store/useStore";

export default function TransactionForm({ editData, setEditData }) {
  const { addTransaction, updateTransaction } = useStore();

  const [form, setForm] = useState(
    editData || { amount: "", category: "", type: "expense", date: "" }
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || !form.category || !form.date) {
      alert("All fields required");
      return;
    }

    if (editData) {
      updateTransaction({ ...form, id: editData.id });
      setEditData(null);
    } else {
      addTransaction(form);
    }

    setForm({ amount: "", category: "", type: "expense", date: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input placeholder="Amount" type="number"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: +e.target.value })}
        className="border p-1" />

      <input placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        className="border p-1" />

      <input type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        className="border p-1" />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button className="bg-blue-500 text-white px-2">
        {editData ? "Update" : "Add"}
      </button>
    </form>
  );
}