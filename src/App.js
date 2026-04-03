import { useState, useEffect } from "react";
import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import { useStore } from "./store/useStore";
import { exportCSV } from "./utils/exportCSV";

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
    <div className="min-h-screen bg-gradient-to-br transition-all">

      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* 🔥 HERO HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-12">

          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Finance Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Smart insights. Better decisions. Full control.
            </p>
          </div>

          {/* ROLE SWITCH */}
          <div className="flex gap-3 bg-white p-2 rounded-full shadow-md">
            {["viewer", "admin"].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                  role === r
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {r.toUpperCase()}
              </button>
            ))}
          </div>

        </div>

        {/* 🔥 SUMMARY */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 mb-12">
          {[
            { label: "Balance", value: balance, color: "text-indigo-600" },
            { label: "Income", value: income, color: "text-green-600" },
            { label: "Expense", value: expense, color: "text-red-600" }
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/80 backdrop-blur-lg shadow-xl hover:scale-105 transition"
            >
              <p className="text-gray-500 text-sm">{item.label}</p>
              <h2 className={`text-3xl font-bold mt-2 ${item.color}`}>
                ₹{item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* FORM */}
        {role === "admin" && (
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl mb-12">
            <h2 className="text-xl font-semibold mb-4">
              Add / Edit Transaction
            </h2>
            <TransactionForm editData={editData} setEditData={setEditData} />
          </div>
        )}

        {/* FILTERS */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl mb-12">
          <h2 className="text-xl font-semibold mb-6">Filters</h2>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="p-3 border rounded-xl focus:ring-2 focus:ring-indigo-400"
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="p-3 border rounded-xl"
            >
              <option value="">All Categories</option>
              {categories.map((c, i) => (
                <option key={i}>{c}</option>
              ))}
            </select>

            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="p-3 border rounded-xl"
            />

            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="p-3 border rounded-xl"
            />
          </div>

          <div className="flex flex-wrap gap-3 mt-4">
            <button
              onClick={() => setSortType("amount")}
              className="px-4 py-2 rounded-lg bg-indigo-500 text-white hover:scale-105 transition"
            >
              Sort by Amount
            </button>

            <button
              onClick={() => setSortType("date")}
              className="px-4 py-2 rounded-lg bg-purple-500 text-white hover:scale-105 transition"
            >
              Sort by Date
            </button>
          </div>
        </div>

        {/* TRANSACTIONS */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl mb-12">
          <h2 className="text-xl font-semibold mb-4">Transactions</h2>

          {filteredData.length === 0 ? (
            <p className="text-center text-gray-500">
              No transactions found
            </p>
          ) : (
            <TransactionList setEditData={setEditData} data={filteredData} />
          )}
        </div>

        {/* CHARTS */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl mb-12">
          <h2 className="text-xl font-semibold mb-4">Analytics</h2>
          <Charts />
        </div>

        {/* INSIGHTS */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl mb-12">
          <h2 className="text-xl font-semibold mb-4">Insights</h2>
          <Insights />
        </div>

        {/* EXPORT */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => exportCSV(transactions)}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            Export CSV
          </button>

          <button
            onClick={exportJSON}
            className="border px-6 py-3 rounded-xl hover:bg-gray-100"
          >
            Export JSON
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;