import { useState } from "react";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  const reply = (text) => {
    if (text.toLowerCase().includes("price")) {
      return "Taxi starts at ₹12/km. Where do you want to travel?";
    }
    if (text.toLowerCase().includes("jibhi")) {
      return "Great choice! Shall I book Chandigarh → Jibhi taxi for you?";
    }
    return "I can help you book taxis in Banjar, Jibhi & Tirthan 🚖";
  };

  return (
    <div className="fixed bottom-5 right-5">

      {open && (
        <div className="w-80 bg-white shadow-2xl rounded-xl p-4 mb-3">
          <div className="text-sm text-gray-700">
            {reply(msg)}
          </div>

          <input
            className="w-full border mt-2 p-2"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Ask anything..."
          />
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="bg-green-500 text-white px-4 py-3 rounded-full"
      >
        AI Chat
      </button>

    </div>
  );
}