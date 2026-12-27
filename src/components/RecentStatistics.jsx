
import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function RecentStatistics({ data, onEdit, onDelete }) {

  const sortedData = [...data].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  return (
    <div className="recent-statistics">

      <h2>Recent Health Statistics</h2>

      {sortedData.length === 0 ? (

        <p className="no-data">No Progress to Show</p>

      ) : (

        <div className="records-list">

          {sortedData.map((record) => (

            <div className="record-card" key={record.id}>

              <div className="record-details">

                <p className="record-description">
                  {record.description}
                </p>

                <p className="record-calories">
                  Calories Intake = {record.calorieIntake}
                </p>

                <p className="record-calories">
                  Calories Burned = {record.calorieBurned}
                </p>

              </div>

              <span className="record-date">
                {record.date}
              </span>

              <div className="record-actions">

                <button
                  className="edit-button"
                  onClick={() => onEdit(record)}
                  aria-label="Edit"
                  title="Edit"
                >
                  <FaEdit />
                </button>

                <button
                  className="delete-button"
                  onClick={() => onDelete(record.id)}
                  aria-label="Delete"
                  title="Delete"
                >
                  <FaTrash />
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default RecentStatistics;
