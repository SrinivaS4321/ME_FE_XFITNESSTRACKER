
import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function WeeklyChart({ data }) {

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const weeklyData = [];

  for (let i = 6; i >= 0; i--) {

    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() - i);

    const dateString = [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, "0"),
      String(currentDate.getDate()).padStart(2, "0")
    ].join("-");

    const dayRecords = data.filter(
      (record) => record.date === dateString
    );

    const totalIntake = dayRecords.reduce(
      (sum, record) => sum + Number(record.calorieIntake),
      0
    );

    const totalBurned = dayRecords.reduce(
      (sum, record) => sum + Number(record.calorieBurned),
      0
    );

    weeklyData.push({
      date: dateString,
      calorieIntake: totalIntake,
      calorieBurned: totalBurned
    });
  }

  return (
    <div className="weekly-chart">

      <h2>Weekly Health Trends</h2>

      <ResponsiveContainer width="100%" height={230}>

        <BarChart data={weeklyData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="calorieIntake"
            name="calorieIntake"
            fill="#8884d8"
          />

          <Bar
            dataKey="calorieBurned"
            name="calorieBurned"
            fill="#82ca9d"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default WeeklyChart;
