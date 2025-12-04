import React from "react";
import "./Departments.css";

export default function Departments() {
  const items = [
    "Mental Health",
    "Neurology",
    "Cardiology",
    "Orthopedics",
    "Pediatrics",
    "Emergency Care"
  ];

  return (
    <div className="dept-bg">
      <h1>Hospital Departments</h1>

      <div className="dept-box">
        {items.map((d, i) => (
          <div key={i} className="dept-card">{d}</div>
        ))}
      </div>
    </div>
  );
}