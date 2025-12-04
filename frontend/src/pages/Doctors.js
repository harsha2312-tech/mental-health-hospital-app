import React from "react";
import "./Doctors.css";

export default function Doctors() {
  const doctors = [
    { name: "Dr. Anita Sharma", dept: "Psychiatry", img: "https://png.pngtree.com/thumb_back/fh260/background/20230613/pngtree-cognitive-psychology-image_2908857.jpg" },
    { name: "Dr. Rohan Gupta", dept: "Neurology", img: "https://media.istockphoto.com/id/2150570043/photo/two-interacting-nerve-cells-with-synapse.jpg?s=612x612&w=0&k=20&c=k07xsspj3nIerZwpAIq0EYeSvuVQ5Ug4jhsBpEzpAaU=" },
    { name: "Dr. Alka Verma", dept: "Mental Health Specialist", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaYlfrJfme-NNqOb3KhdPxkbC3474NJYA-4Q&s" }
  ];

  return (
    <div className="doctor-bg">
      <h1>Our Specialist Doctors 🩺</h1>

      <div className="doctor-box">
        {doctors.map((d, i) => (
          <div key={i} className="card">
            <img src={d.img} alt="doctor" />
            <h3>{d.name}</h3>
            <p>{d.dept}</p>
          </div>
        ))}
      </div>
    </div>
  );
}