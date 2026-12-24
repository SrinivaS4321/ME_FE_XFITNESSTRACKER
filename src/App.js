
import React, { useEffect, useState } from "react";
import "./App.css";

import HealthForm from "./components/HealthForm";
import RecentStatistics from "./components/RecentStatistics";
import WeeklyChart from "./components/WeeklyChart";
import OverallChart from "./components/OverallChart";

function App() {
  const [healthData, setHealthData] = useState(() => {
    try {
      const savedData = localStorage.getItem("healthAndFitness");
      return savedData ? JSON.parse(savedData) : [];
    } catch (error) {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "healthAndFitness",
      JSON.stringify(healthData)
    );
  }, [healthData]);

  const handleAdd = () => {
    setEditData(null);
    setShowForm(true);
  };

  const handleSubmit = (formData) => {
    if (editData) {
      setHealthData((previousData) =>
        previousData.map((item) =>
          item.id === editData.id
            ? { ...formData, id: editData.id }
            : item
        )
      );
    } else {
      setHealthData((previousData) => [
        ...previousData,
        {
          ...formData,
          id: Date.now()
        }
      ]);
    }

    setShowForm(false);
    setEditData(null);
  };

  const handleEdit = (record) => {
    setEditData(record);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setHealthData((previousData) =>
        previousData.filter((item) => item.id !== id)
      );
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditData(null);
  };

  // Check whether any record belongs to the last 7 calendar days.
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6);

  const hasWeeklyData = healthData.some((item) => {
    const [year, month, day] = item.date.split("-").map(Number);
    const recordDate = new Date(year, month - 1, day);

    return recordDate >= sevenDaysAgo && recordDate <= today;
  });

  return (
    <div className="app-container">

      <h1>Health And Fitness Tracker</h1>

      <div className="dashboard">

        <div className="add-data-section">

          <h2>Update Today's Data</h2>

          <button
            className="add-button"
            onClick={handleAdd}
          >
            + Add data
          </button>

        </div>

        <div className="weekly-section">

          {hasWeeklyData && (
            <WeeklyChart data={healthData} />
          )}

        </div>

      </div>

      <div className="statistics-container">

        <div className="recent-section">

          <RecentStatistics
            data={healthData}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        </div>

        <div className="overall-section">

          <OverallChart data={healthData} />

        </div>

      </div>

      {showForm && (
        <HealthForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          editData={editData}
        />
      )}

    </div>
  );
}

export default App;
