import React, { useState, useEffect } from 'react';
import { ChefHat } from 'lucide-react';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import { initializeChat, sendMessageToGemini } from './services/gemini';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if the API key is set
    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      setError("Please set VITE_GEMINI_API_KEY in your .env file to connect to the Gemini API.");
    }
  }, []);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = { sender: 'user', text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await sendMessageToGemini(text);
      const botMessage = { sender: 'bot', text: response, timestamp: new Date() };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage = {
        sender: 'bot',
        text: "I'm sorry, I'm having trouble connecting to my kitchen right now. Please try again later.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="chat-wrapper">
        {/* Header */}
        <div className="chat-header">
          <div className="logo-container">
            <ChefHat size={28} />
          </div>
          <div className="header-info">
            <h1>MDN Restaurant</h1>
            <p>
              <span className="status-dot"></span>
              Online - Ready to assist
            </p>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div style={{ background: '#ef4444', color: 'white', padding: '0.75rem', fontSize: '0.875rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {/* Chat Area */}
        <ChatWindow messages={messages} isLoading={isLoading} />

        {/* Input Area */}
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}

export default App;
