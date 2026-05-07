import React, { useEffect, useRef } from 'react';
import { ChefHat } from 'lucide-react';

const ChatWindow = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const formatTime = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    }).format(date);
  };

  return (
    <div className="messages-container">
      {/* Welcome Message */}
      <div className="message-wrapper bot">
        <div className="message-bubble">
          Hello! Welcome to MDN Restaurant! 🍽️ I am your friendly virtual assistant, here to help you with everything related to our restaurant. <br/><br/>
          Whether you're looking for recommendations from our delicious Indian, Chinese, and fast food menu, need to book a table for your family and friends, or just want to know our opening hours and location, I've got you covered! <br/><br/>
          How can I assist you today?
        </div>
        <span className="message-time">Now</span>
      </div>

      {/* Message History */}
      {messages.map((msg, index) => (
        <div key={index} className={`message-wrapper ${msg.sender}`}>
          <div className="message-bubble">
            {/* Simple Markdown-like formatting for bold text */}
            {msg.text.split('\n').map((line, i) => (
              <span key={i}>
                {line.split('**').map((part, j) => (
                  j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                ))}
                <br />
              </span>
            ))}
          </div>
          <span className="message-time">{formatTime(msg.timestamp)}</span>
        </div>
      ))}

      {/* Typing Indicator */}
      {isLoading && (
        <div className="message-wrapper bot">
          <div className="message-bubble">
            <div className="typing-indicator">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatWindow;
