import { useStore } from "../store/useStore";

export default function Insights() {
  const { transactions } = useStore();

  const hasData = transactions.length > 0;

  // ================================
  // 🔹 CATEGORY TOTALS
  // ================================
  const categoryTotals = {};
  transactions.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  const highest = hasData
    ? Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]
    : ["No Data", 0];

  // ================================
  // 🔹 MONTHLY EXPENSES
  // ================================
  const monthlyExpenses = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      const month = new Date(t.date).toLocaleString("default", {
        month: "short",
        year: "numeric",
      });

      monthlyExpenses[month] =
        (monthlyExpenses[month] || 0) + t.amount;
    }
  });

  const months = Object.keys(monthlyExpenses);

  // ================================
  // 🔹 COMPARISON
  // ================================
  let comparisonText = "Add data to see trends";
  let comparisonColor = "text-gray-400";

  if (months.length >= 2) {
    const last = monthlyExpenses[months[months.length - 1]];
    const prev = monthlyExpenses[months[months.length - 2]];

    if (last > prev) {
      comparisonText = "Expenses increased compared to last month";
      comparisonColor = "text-red-500";
    } else if (last < prev) {
      comparisonText = "Expenses decreased compared to last month";
      comparisonColor = "text-green-600";
    } else {
      comparisonText = "Expenses stayed the same";
      comparisonColor = "text-gray-600";
    }
  }

  // ================================
  // 🔹 PERCENT
  // ================================
  let percentText = "No data yet";

  if (months.length >= 2) {
    const last = monthlyExpenses[months[months.length - 1]];
    const prev = monthlyExpenses[months[months.length - 2]];

    if (prev !== 0) {
      const percent = ((last - prev) / prev) * 100;

      if (percent > 0) {
        percentText = `You spent ${percent.toFixed(1)}% more this month`;
      } else {
        percentText = `You saved ${Math.abs(percent).toFixed(
          1
        )}% more this month`;
      }
    }
  }

  // ================================
  // 🔹 FOOD
  // ================================
  const foodExpenses = transactions
    .filter((t) => t.category === "Food" && t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const foodText = hasData
    ? foodExpenses > 0
      ? `Food expenses total ₹${foodExpenses}`
      : "No food expenses recorded"
    : "Add transactions to see food insights";

  return (
    <div className="mt-8 space-y-6">

      {/* EMPTY STATE */}
      {!hasData && (
        <div className="text-center py-10 rounded-2xl bg-[#f0fdfa] border border-dashed border-[#ccfbf1]">
          <h3 className="text-lg font-semibold text-gray-600">
            📊 No Insights Yet
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            Add transactions to unlock smart analytics & insights
          </p>
        </div>
      )}

      {/* INSIGHT CARDS */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {/* TOP CATEGORY */}
        <div className="p-6 rounded-2xl bg-[#f0fdfa] border border-[#ccfbf1] shadow-sm hover:shadow-md hover:scale-105 transition">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            🏆 Top Category
          </p>
          <h3 className="text-xl font-bold text-[#0f766e] mt-2">
            {highest?.[0]}
          </h3>
        </div>

        {/* COMPARISON */}
        <div className="p-6 rounded-2xl bg-[#f0fdfa] border border-[#ccfbf1] shadow-sm hover:shadow-md hover:scale-105 transition">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            📊 Monthly Trend
          </p>
          <h3 className={`text-sm font-semibold mt-2 ${comparisonColor}`}>
            {comparisonText}
          </h3>
        </div>

        {/* PERCENT */}
        <div className="p-6 rounded-2xl bg-[#f0fdfa] border border-[#ccfbf1] shadow-sm hover:shadow-md hover:scale-105 transition">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            📈 Spending Change
          </p>
          <h3 className="text-sm font-semibold mt-2 text-[#0f766e]">
            {percentText}
          </h3>
        </div>

        {/* FOOD */}
        <div className="p-6 rounded-2xl bg-[#f0fdfa] border border-[#ccfbf1] shadow-sm hover:shadow-md hover:scale-105 transition">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            🍔 Food Insights
          </p>
          <h3 className="text-sm font-semibold mt-2 text-[#0f766e]">
            {foodText}
          </h3>
        </div>

      </div>

    </div>
  );
}