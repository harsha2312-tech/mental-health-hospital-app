import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-bg">
      <div className="home-card">
        <h1>Welcome to HopeCare Mental Health Hospital 🧠💙</h1>
        <p>
          Your emotional well-being matters.  
          We provide support for stress, anxiety, depression & overall mental wellness.
        </p>

        <button 
          className="chat-btn"
          onClick={() => window.location.href = "/chat"}
        >
          Start Mental Health Chat 💚
        </button>
      </div>
    </div>
  );
}