import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, BarChart, Bar,
  ResponsiveContainer, CartesianGrid, Legend
} from "recharts";
import { useStore } from "../store/useStore";

export default function Charts() {
  const { transactions } = useStore();

  // 🔹 CATEGORY DATA
  const categoryData = Object.values(
    transactions.reduce((acc, t) => {
      acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
      acc[t.category].value += t.amount;
      return acc;
    }, {})
  );

  // 🔹 MONTHLY DATA
  const monthly = Object.values(
    transactions.reduce((acc, t) => {
      const m = t.date.slice(0, 7);
      acc[m] = acc[m] || { month: m, total: 0 };
      acc[m].total += t.amount;
      return acc;
    }, {})
  );

  // 🎨 PIE COLORS (attractive but not too loud)
  const COLORS = [
    "#6366F1", "#22C55E", "#F59E0B",
    "#EF4444", "#0EA5E9", "#A855F7"
  ];

  return (
    <div className="w-full mt-6 space-y-6">

      {/* 🔥 TOP SECTION (2 equal cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 📈 LINE CHART */}
        <div className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Transaction Trend
          </h2>

          <div className="h-[320px] w-full">
            <ResponsiveContainer>
              <LineChart data={transactions}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#6366F1"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🥧 PIE CHART */}
        <div className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Category Distribution
          </h2>

          <div className="h-[320px] w-full flex items-center justify-center">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={110}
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

      {/* 🔥 BOTTOM FULL WIDTH CARD */}
      <div className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-md transition">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Monthly Comparison
        </h2>

        <div className="h-[320px] w-full">
          <ResponsiveContainer>
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar
                dataKey="total"
                fill="#6366F1"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}