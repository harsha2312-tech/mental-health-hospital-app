import React, { useState } from "react";
import "./ChatbotBox.css";

export default function ChatbotBox() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! How can I support your mental health today? 💚"
    }
  ]);

  const [input, setInput] = useState("");

  // ---------------- AI REPLY LOGIC ----------------
  const getReply = (msg) => {
    msg = msg.toLowerCase();

    // ----- MOTIVATIONAL -----
    if (msg.includes("motivate") || msg.includes("motivation") || msg.includes("inspire")) {
      return "You’ve survived every difficult day in your life 💚 You're stronger than you know. Better days are coming.";
    }

    // ----- SAD -----
    if (msg.includes("sad") || msg.includes("hurt") || msg.includes("feeling sad")) {
      return "I’m really sorry you're feeling this way 💛 Your feelings are valid. You don’t have to face this alone.";
    }

    // ----- DEPRESSION -----
    if (msg.includes("depressed") || msg.includes("depression") || msg.includes("down")) {
      return "Depression feels heavy 💚 but you are not alone. One step at a time… I’m right here supporting you.";
    }

    // ----- STRESS -----
    if (msg.includes("stress") || msg.includes("tension") || msg.includes("pressure")) {
      return "Stress doesn't mean you're weak 💙 It simply means you're trying very hard. Take a slow deep breath… you're doing your best.";
    }

    // ----- ANXIETY -----
    if (msg.includes("anxiety") || msg.includes("anxious") || msg.includes("ghabrahat")) {
      return "Anxiety feels scary, I understand 💙 Try this grounding: Look around and name 3 things you can see. You're safe.";
    }

    // ----- OVERTHINKING -----
    if (msg.includes("overthinking") || msg.includes("thinking too much")) {
      return "Overthinking steals your peace 💚 Pause… breathe… everything doesn’t need a conclusion right now.";
    }

    // ----- ALONE -----
    if (msg.includes("alone") || msg.includes("lonely") || msg.includes("akela")) {
      return "You might feel alone, but you're not 💙 I’m here with you, listening to you.";
    }

    // ----- NOT FEELING WELL -----
    if (msg.includes("not feeling well") || msg.includes("bimaar") || msg.includes("theek nahi")) {
      return "I'm sorry you're not feeling well 💛 Is it emotional or physical? I’ll support you either way.";
    }

    // ----- FEVER -----
    if (msg.includes("fever") || msg.includes("bukhar")) {
      return "Please take rest and drink warm water 🩺 If the fever is high, visit a doctor.";
    }

    // ----- PAIN -----
    if (msg.includes("pain") || msg.includes("dard")) {
      return "Mild pain may reduce with rest 💙 But if it's severe, consult a doctor.";
    }

    // ----- GENERAL -----
    if (msg.includes("hi") || msg.includes("hello")) {
      return "Hello! I’m here for your emotional well-being 💚 How are you feeling?";
    }

    // ----- DEFAULT -----
    return "I'm listening… tell me more 💙";
  };

  // ---------------- SEND MESSAGE ----------------
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    const botMsg = { sender: "bot", text: getReply(input) };

    setMessages([...messages, userMsg, botMsg]);

    await fetch("http://127.0.0.1:8000/api/chat/", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    user_message: input,
    bot_reply: getReply(input),
  }),
});
    setInput("");
  };

  return (
    <div className="chat-wrapper">
      <h2 className="chat-heading">🧠 HopeCare Mental Health AI Support</h2>

      <div className="chat-area">
        {messages.map((m, index) => (
          <div key={index} className={`msg ${m.sender}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="input-box">
        <input
          type="text"
          placeholder="Type what you're feeling…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e)=> e.key==="Enter" && sendMessage()}
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}