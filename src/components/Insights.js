import { useStore } from "../store/useStore";

export default function Insights() {
  const { transactions } = useStore();

  // 🔹 Handle empty case
  if (!transactions.length) {
    return <p>No data available for insights</p>;
  }

  // ================================
  // 🔹 1. CATEGORY TOTALS
  // ================================
  const categoryTotals = {};

  transactions.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  const highest = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])[0];

  // ================================
  // 🔹 2. MONTHLY EXPENSES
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
  // 🔹 3. MONTHLY COMPARISON
  // ================================
  let comparisonText = "Not enough data";

  if (months.length >= 2) {
    const last = monthlyExpenses[months[months.length - 1]];
    const prev = monthlyExpenses[months[months.length - 2]];

    if (last > prev) {
      comparisonText = "Expenses increased compared to last month";
    } else if (last < prev) {
      comparisonText = "Expenses decreased compared to last month";
    } else {
      comparisonText = "Expenses stayed the same";
    }
  }

  // ================================
  // 🔹 4. PERCENTAGE CHANGE
  // ================================
  let percentText = "";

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
  // 🔹 5. FOOD CATEGORY TREND
  // ================================
  const foodExpenses = transactions
    .filter((t) => t.category === "Food" && t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const foodText =
    foodExpenses > 0
      ? `Food expenses total ₹${foodExpenses}`
      : "No food expenses recorded";

  // ================================
  // 🔹 UI OUTPUT
  // ================================
  return (
    <div className="mt-4">

      {/* 🔹 Highest Category */}
      <p> Top Category: {highest?.[0]}</p>

      {/* 🔹 Monthly Comparison */}
      <p> {comparisonText}</p>

      {/* 🔹 Percentage Insight */}
      {percentText && <p> {percentText}</p>}

      {/* 🔹 Food Trend */}
      <p> {foodText}</p>
    </div>
  );
}