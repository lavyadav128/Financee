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
    : [{ name: "No Data", value: 1 }];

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

  // 🎨 MINT COLOR PALETTE
  const COLORS = hasData
    ? ["#14b8a6", "#22c55e", "#0ea5e9", "#f59e0b", "#ef4444", "#10b981"]
    : ["#e5e7eb"];

  return (
    <div className="w-full mt-10 space-y-10">

      {/* EMPTY STATE */}
      {!hasData && (
        <div className="flex flex-col items-center justify-center text-center bg-[#f0fdfa] border border-[#ccfbf1] rounded-2xl p-8 shadow-sm">
          <div className="text-4xl mb-2">📊</div>
          <h3 className="text-lg font-semibold text-gray-700">
            No analytics yet
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            Add transactions to unlock powerful insights
          </p>
        </div>
      )}

      {/* 🔥 ALL 3 CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* 📈 LINE CHART */}
        <div className="rounded-2xl bg-[#f0fdfa] border border-[#ccfbf1] shadow-sm hover:shadow-md transition p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Transaction Trend
            </h2>
            <p className="text-xs text-gray-500">
              Track your spending over time
            </p>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ccfbf1" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#475569" }} />
                <YAxis tick={{ fontSize: 12, fill: "#475569" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #ccfbf1",
                    backgroundColor: "#f0fdfa"
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke={hasData ? "#14b8a6" : "#9ca3af"}
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🥧 PIE CHART */}
        <div className="rounded-2xl bg-[#f0fdfa] border border-[#ccfbf1] shadow-sm hover:shadow-md transition p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Category Distribution
            </h2>
            <p className="text-xs text-gray-500">
              Where your money goes
            </p>
          </div>

          <div className="h-[300px] w-full flex items-center justify-center">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label={hasData}
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #ccfbf1",
                    backgroundColor: "#f0fdfa"
                  }}
                />
                {hasData && <Legend />}
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 📊 BAR CHART */}
        <div className="rounded-2xl bg-[#f0fdfa] border border-[#ccfbf1] shadow-sm hover:shadow-md transition p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Monthly Comparison
            </h2>
            <p className="text-xs text-gray-500">
              Compare your monthly performance
            </p>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ccfbf1" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#475569" }} />
                <YAxis tick={{ fontSize: 12, fill: "#475569" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #ccfbf1",
                    backgroundColor: "#f0fdfa"
                  }}
                />
                <Bar
                  dataKey="total"
                  fill={hasData ? "#14b8a6" : "#9ca3af"}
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