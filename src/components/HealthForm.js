
import React, { useEffect, useState } from "react";

function HealthForm({ onSubmit, onCancel, editData }) {

  const [date, setDate] = useState("");
  const [calorieIntake, setCalorieIntake] = useState("");
  const [calorieBurned, setCalorieBurned] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editData) {
      setDate(editData.date);
      setCalorieIntake(String(editData.calorieIntake));
      setCalorieBurned(String(editData.calorieBurned));
      setDescription(editData.description);
    } else {
      const currentDate = new Date();
      const localDate = [
        currentDate.getFullYear(),
        String(currentDate.getMonth() + 1).padStart(2, "0"),
        String(currentDate.getDate()).padStart(2, "0")
      ].join("-");

      setDate(localDate);
      setCalorieIntake("");
      setCalorieBurned("");
      setDescription("");
    }
  }, [editData]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !date ||
      calorieIntake === "" ||
      calorieBurned === "" ||
      !description.trim()
    ) {
      return;
    }

    const intake = Number(calorieIntake);
    const burned = Number(calorieBurned);

    if (
      !Number.isFinite(intake) ||
      !Number.isFinite(burned) ||
      intake < 0 ||
      burned < 0
    ) {
      return;
    }

    onSubmit({
      date,
      calorieIntake: intake,
      calorieBurned: burned,
      description: description.trim()
    });
  };

  return (
    <div className="modal-overlay">

      <div className="modal-container">

        <h3>
          {editData
            ? "Let's see what you want to change!"
            : "Update Today's Data"}
        </h3>

        <form onSubmit={handleSubmit}>

          <label>Date:</label>

          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />

          <label>Calorie Intake:</label>

          <input
            type="number"
            placeholder="Enter Today's Calorie Intake"
            value={calorieIntake}
            onChange={(event) =>
              setCalorieIntake(event.target.value)
            }
            min="0"
            required
          />

          <label>Calorie Burned:</label>

          <input
            type="number"
            placeholder="Enter Today's Calorie Burned"
            value={calorieBurned}
            onChange={(event) =>
              setCalorieBurned(event.target.value)
            }
            min="0"
            required
          />

          <label>Short Description:</label>

          <input
            type="text"
            placeholder="Enter a short description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            required
          />

          <button type="submit" className="submit-button">
            Submit
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

        </form>

      </div>

    </div>
  );
}

export default HealthForm;
