import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, BarChart, Bar,
  ResponsiveContainer, CartesianGrid, Legend
} from "recharts";
import { useStore } from "../store/useStore";

export default function Charts() {
  const { transactions } = useStore();

  const hasData = transactions.length > 0;

  // 🔹 CATEGORY DATA
  const categoryData = hasData
    ? Object.values(
        transactions.reduce((acc, t) => {
          acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
          acc[t.category].value += t.amount;
          return acc;
        }, {})
      )
    : [
        { name: "No Data", value: 1 }
      ];

  // 🔹 MONTHLY DATA
  const monthly = hasData
    ? Object.values(
        transactions.reduce((acc, t) => {
          const m = t.date.slice(0, 7);
          acc[m] = acc[m] || { month: m, total: 0 };
          acc[m].total += t.amount;
          return acc;
        }, {})
      )
    : [
        { month: "Jan", total: 0 },
        { month: "Feb", total: 0 },
        { month: "Mar", total: 0 }
      ];

  // 🔹 LINE DATA
  const lineData = hasData
    ? transactions
    : [
        { date: "Day 1", amount: 0 },
        { date: "Day 2", amount: 0 },
        { date: "Day 3", amount: 0 }
      ];

  // 🎨 COLORS
  const COLORS = hasData
    ? [
        "#6366F1", "#22C55E", "#F59E0B",
        "#EF4444", "#0EA5E9", "#A855F7"
      ]
    : ["#D1D5DB"]; // gray when no data

  return (
    <div className="w-full mt-8 space-y-8">

      {/* 🔥 NO DATA MESSAGE */}
      {!hasData && (
        <div className="text-center text-gray-500 text-sm">
          No transaction data yet — charts will update once you add entries
        </div>
      )}

      {/* 🔥 TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 📈 LINE CHART */}
        <div className="relative p-[1px] rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-5 h-full shadow-lg">

            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              📈 Transaction Trend
            </h2>

            <div className="h-[300px] w-full">
              <ResponsiveContainer>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#6366F1"
                    strokeWidth={3}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>

        {/* 🥧 PIE CHART */}
        <div className="relative p-[1px] rounded-2xl bg-gradient-to-r from-green-400 via-blue-500 to-purple-500">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-5 h-full shadow-lg">

            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              🥧 Category Distribution
            </h2>

            <div className="h-[300px] w-full flex items-center justify-center">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>

      </div>

      {/* 🔥 MONTHLY BAR CHART */}
      <div className="relative p-[1px] rounded-2xl bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg">

          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            📊 Monthly Comparison
          </h2>

          <div className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="total"
                  fill="#6366F1"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>

    </div>
  );
}