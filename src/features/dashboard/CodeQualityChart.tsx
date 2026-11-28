
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const qualityData = [
  { name: "Healthy", value: 72, color: "#6366F1" },
  { name: "Needs attention", value: 20, color: "#F59E0B" },
  { name: "Critical", value: 8, color: "#EF4444" },
];

function CodeQualityChart() {
  return (
    <div className="rounded-xl border border-white/5 bg-[#151821] p-5">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-white">
          Repository health
        </h2>
        <p className="mt-1 text-xs text-gray-500">
          Functional health across your repositories
        </p>
      </div>

      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="h-52 w-full sm:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={qualityData}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={82}
                paddingAngle={4}
                stroke="none"
              >
                {qualityData.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1C202B",
                  border: "1px solid #303544",
                  borderRadius: "8px",
                  color: "#FFFFFF",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex w-full flex-col gap-4 sm:w-1/2">
          {qualityData.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-400">{item.name}</span>
              </div>
              <span className="text-sm font-semibold text-white">
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CodeQualityChart;
