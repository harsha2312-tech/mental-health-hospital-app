import React, { useState } from "react";
import "./Appointment.css";

export default function Appointment() {

  // ------------------- STATE -------------------
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [date, setDate] = useState("");

  // ------------------- SUBMIT FUNCTION -------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/api/appointment/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: fullName,
        email: "test@gmail.com",         
        doctor: department, 
        date: date,
        message: "No message added"
      }),
    });

    const data = await response.json();
    alert(data.message);

    // clear fields
    setFullName("");
    setPhone("");
    setDepartment("");
    setDate("");
  };


  return (
    <div className="app-bg">
      <div className="form-box">
        <h2>Book Appointment 🩺</h2>

        {/* --------- FORM START --------- */}
        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button type="submit">Submit</button>

        </form>
        {/* --------- FORM END --------- */}

      </div>
    </div>
  );
}