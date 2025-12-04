import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="logo">🩺 HopeCare Hospital</div>

      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/doctors">Doctors</a></li>
        <li><a href="/departments">Departments</a></li>
        <li><a href="/appointment">Appointment</a></li>
        <li><a href="/chat">Mental Health Chatbot</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  );
}