
import React from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function OverallChart({ data }) {

  const totalIntake = data.reduce(
    (sum, item) => sum + Number(item.calorieIntake),
    0
  );

  const totalBurned = data.reduce(
    (sum, item) => sum + Number(item.calorieBurned),
    0
  );

  const hasData = totalIntake > 0 || totalBurned > 0;

  const chartData = hasData
    ? [
        { name: "Intake", value: totalIntake },
        { name: "Burned", value: totalBurned }
      ]
    : [
        { name: "Intake", value: 1 },
        { name: "Burned", value: 1 }
      ];

  const COLORS = ["#a000ff", "#ff9800"];

  return (
    <div className="overall-chart">

      <h2>Overall Data</h2>

      <ResponsiveContainer width="100%" height={230}>

        <PieChart>

          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            outerRadius={75}
          >

            {chartData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default OverallChart;
