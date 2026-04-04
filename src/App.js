import { useState, useEffect } from "react";
import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import { useStore } from "./store/useStore";
import { exportCSV } from "./utils/exportCSV";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

function App() {
  const { transactions, role, darkMode, setRole } = useStore();

  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");
  const [filteredData, setFilteredData] = useState(transactions);

  const [categoryFilter, setCategoryFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    let data = [...transactions];

    if (search) {
      data = data.filter((t) =>
        t.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (categoryFilter) {
      data = data.filter((t) => t.category === categoryFilter);
    }

    if (startDate) {
      data = data.filter((t) => new Date(t.date) >= new Date(startDate));
    }

    if (endDate) {
      data = data.filter((t) => new Date(t.date) <= new Date(endDate));
    }

    if (sortType === "amount") {
      data.sort((a, b) => b.amount - a.amount);
    }

    if (sortType === "date") {
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    setFilteredData(data);
  }, [transactions, search, sortType, categoryFilter, startDate, endDate]);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(transactions, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
  };

  const categories = [...new Set(transactions.map((t) => t.category))];

  return (
    <div className="min-h-screen bg-[#eef7f5]">

      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">

        {/* HERO */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">

          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
              Take control of your <br />
              <span className="text-teal-600">finances</span>
            </h1>

            <p className="text-gray-500 mt-3 text-sm md:text-base max-w-md">
              Track spending, analyze trends, and make smarter financial decisions.
            </p>
          </div>

          {/* ROLE SWITCH */}
          <div className="flex gap-2 bg-white/70 backdrop-blur-md p-1.5 rounded-full border border-[#ccfbf1] shadow-sm">
            {["viewer", "admin"].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition ${
                  role === r
                    ? "bg-teal-600 text-white"
                    : "text-gray-600 hover:bg-[#ecfdf5]"
                }`}
              >
                {r.toUpperCase()}
              </button>
            ))}
          </div>

        </div>

        {/* SUMMARY CARDS */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 mb-10">
          {[
            { label: "Balance", value: balance },
            { label: "Income", value: income },
            { label: "Expense", value: expense }
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl p-5 shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-500 text-xs md:text-sm">{item.label}</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-2 text-gray-800">
                ₹{item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* FORM */}
        {role === "admin" && (
          <div className="bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl p-5 shadow-sm mb-10">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Add / Edit Transaction
            </h2>
            <TransactionForm editData={editData} setEditData={setEditData} />
          </div>
        )}

        {/* FILTERS */}
        <div className="bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl p-5 shadow-sm mb-10">
          <h2 className="text-lg font-semibold mb-5 text-gray-800">Filters</h2>

          <div className="grid gap-4 md:grid-cols-2">

            <input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="p-3 rounded-xl border border-[#ccfbf1] bg-white focus:ring-2 focus:ring-teal-500 outline-none"
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="p-3 rounded-xl border border-[#ccfbf1] bg-white"
            >
              <option value="">All Categories</option>
              {categories.map((c, i) => (
                <option key={i}>{c}</option>
              ))}
            </select>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Start Date"
                value={startDate ? dayjs(startDate) : null}
                onChange={(newValue) =>
                  setStartDate(
                    newValue ? newValue.format("YYYY-MM-DD") : ""
                  )
                }
                format="DD/MM/YYYY"
                slotProps={{
                  textField: {
                    fullWidth: true,
                    className: "bg-white rounded-xl"
                  }
                }}
              />
            </LocalizationProvider>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="End Date"
                value={endDate ? dayjs(endDate) : null}
                onChange={(newValue) =>
                  setEndDate(
                    newValue ? newValue.format("YYYY-MM-DD") : ""
                  )
                }
                format="DD/MM/YYYY"
                slotProps={{
                  textField: {
                    fullWidth: true,
                    className: "bg-white rounded-xl"
                  }
                }}
              />
            </LocalizationProvider>

          </div>

          <div className="flex flex-wrap gap-3 mt-5">
            <button
              onClick={() => setSortType("amount")}
              className="px-4 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition text-sm"
            >
              Sort by Amount
            </button>

            <button
              onClick={() => setSortType("date")}
              className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-black transition text-sm"
            >
              Sort by Date
            </button>
          </div>
        </div>

        {/* TRANSACTIONS */}
        <div className="bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl p-5 shadow-sm mb-10">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Transactions
          </h2>

          {filteredData.length === 0 ? (
            <p className="text-center text-gray-500">
              No transactions found
            </p>
          ) : (
            <TransactionList setEditData={setEditData} data={filteredData} />
          )}
        </div>

        {/* CHARTS */}
        <div className="bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl p-5 shadow-sm mb-10">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Analytics
          </h2>
          <Charts />
        </div>

        {/* INSIGHTS */}
        <div className="bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl p-5 shadow-sm mb-10">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Insights
          </h2>
          <Insights />
        </div>

        {/* EXPORT */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={() => exportCSV(transactions)}
            className="bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700 transition text-sm"
          >
            Export CSV
          </button>

          <button
            onClick={exportJSON}
            className="border border-[#ccfbf1] px-6 py-3 rounded-xl hover:bg-[#ecfdf5] transition text-sm"
          >
            Export JSON
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;