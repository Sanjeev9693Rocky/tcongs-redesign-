import { useState } from "react";
import "./ChatButton.css";

function ChatButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="chat-box">
          <div className="chat-header">
            <div>
              <strong>Let's Talk 👋</strong>
              <span>We’re here to help</span>
            </div>

            <button onClick={() => setOpen(false)}>×</button>
          </div>

          <div className="chat-body">
            <div className="bot-message">
              Hi! How can we help you today?
            </div>

            <div className="chat-options">
              <a href="#contact" onClick={() => setOpen(false)}>
                🚀 Start a Project
              </a>

              <a href="#services" onClick={() => setOpen(false)}>
                💡 Our Services
              </a>

              <a href="mailto:info@tcongsinfotech.com">
                ✉️ Send an Email
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        className={`chat-button ${open ? "chat-open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span className="chat-icon">
          {open ? "×" : "💬"}
        </span>

        {!open && <span>Chat</span>}
      </button>
    </>
  );
}

export default ChatButton;