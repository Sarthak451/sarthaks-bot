import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hey Sarthak 👋 Welcome to your Premium AI Bot!" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const chatEndRef = useRef(null);

  // Auto Scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const updatedMessages = [...messages, { role: "user", content: input }];
    setMessages(updatedMessages);
    setInput("");
    setTyping(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: updatedMessages }),
    });

    const data = await response.json();
    setTyping(false);

    setMessages([...updatedMessages, { role: "assistant", content: data.reply }]);
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      {/* Sidebar */}
      <div className="sidebar">
        <h2>🚀 Sarthak's Bot</h2>
        <button onClick={() => setMessages([
          { role: "assistant", content: "New conversation started." }
        ])}>
          + New Chat
        </button>
        <div className="toggle">
          <label>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            Dark Mode
          </label>
        </div>
      </div>

      {/* Chat Area */}
      <div className="chat-container">
        <div className="chat-box">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.role}`}
            >
              {msg.content}
            </div>
          ))}

          {typing && (
            <div className="message assistant typing">
              <span></span><span></span><span></span>
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        <div className="input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type your message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}
