"use client";
import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();
    const botMsg = { role: "bot", content: data.reply };
    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200 p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
        <h1 className="text-2xl font-semibold text-blue-700 text-center mb-4">
          🏢 ABS Developers Chatbot
        </h1>

        <div
          id="chat-window"
          className="h-[400px] overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50"
        >
          {messages.length === 0 && (
            <p className="text-gray-400 text-center">
              👋 Hi! Ask me about ABS Developers projects or policies.
            </p>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`my-2 p-3 rounded-lg max-w-[80%] ${
                msg.role === "user"
                  ? "bg-blue-600 text-white ml-auto text-right"
                  : "bg-gray-200 text-gray-800 mr-auto"
              }`}
            >
              {msg.content}
            </div>
          ))}

          {loading && (
            <div className="text-gray-500 italic text-sm mt-2">Typing...</div>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask about ABS projects or policies..."
            className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium transition"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
