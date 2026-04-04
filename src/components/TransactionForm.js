import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";

// 🔥 MUI DATE PICKER IMPORTS
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

export default function TransactionForm({ editData, setEditData }) {
  const { addTransaction, updateTransaction } = useStore();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    date: ""
  });

  const [error, setError] = useState("");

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
    <div className="bg-[#f0fdfa] shadow-md border border-[#ccfbf1] rounded-2xl p-6">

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
            className="p-3 border border-[#ccfbf1] bg-white/70 rounded-xl 
                       focus:ring-2 focus:ring-[#14b8a6] outline-none transition"
          />

          {/* CATEGORY */}
          <input
            type="text"
            placeholder="Category (Food, Travel...)"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="p-3 border border-[#ccfbf1] bg-white/70 rounded-xl 
                       focus:ring-2 focus:ring-[#14b8a6] outline-none transition"
          />

          {/* DATE PICKER */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Select Date"
              value={form.date ? dayjs(form.date) : null}
              onChange={(newValue) =>
                setForm({
                  ...form,
                  date: newValue
                    ? newValue.format("YYYY-MM-DD")
                    : ""
                })
              }
              format="DD/MM/YYYY"
              slotProps={{
                textField: {
                  fullWidth: true,
                  sx: {
                    backgroundColor: "rgba(255,255,255,0.7)",
                    borderRadius: "12px",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#ccfbf1"
                      },
                      "&:hover fieldset": {
                        borderColor: "#14b8a6"
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#14b8a6"
                      }
                    }
                  }
                }
              }}
            />
          </LocalizationProvider>

          {/* TYPE */}
          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className="p-3 border border-[#ccfbf1] bg-white/70 rounded-xl 
                       focus:ring-2 focus:ring-[#14b8a6] outline-none transition"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

        </div>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">

          <button
            type="submit"
            className={`flex-1 py-3 rounded-xl text-white font-semibold shadow transition ${
              editData
                ? "bg-[#22c55e] hover:bg-[#16a34a]"
                : "bg-[#14b8a6] hover:bg-[#0f766e]"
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
              className="flex-1 py-3 rounded-xl border border-[#ccfbf1] 
                         hover:bg-[#ccfbf1] transition"
            >
              Cancel
            </button>
          )}

        </div>

      </form>
    </div>
  );
}