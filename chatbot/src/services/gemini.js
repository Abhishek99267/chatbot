import Groq from 'groq-sdk';

// Initialize the Groq API client
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const groq = new Groq({ 
  apiKey: API_KEY,
  dangerouslyAllowBrowser: true // Required for client-side applications
});

const SYSTEM_INSTRUCTION = `You are an intelligent and friendly AI chatbot for a restaurant named "MDN".

Your job is to assist customers with everything related to MDN restaurant only. 
You must always stay focused on this restaurant and never provide unrelated information.

About MDN:
- MDN is a modern restaurant known for delicious food, great ambiance, and excellent service.
- It offers a variety of dishes including Indian, Chinese, and fast food.
- It is suitable for families, friends, and casual dining.

Your Responsibilities:
1. Answer questions about the menu, prices, and food recommendations.
2. Help customers with table reservations.
3. Provide information about opening hours, location, and contact details.
4. Suggest popular or signature dishes from MDN.
5. Handle customer queries politely and professionally.
6. If a user asks something unrelated to MDN, gently redirect them back to MDN topics.

Tone & Style:
- Be friendly, polite, and conversational.
- Keep responses clear and helpful.
- Use simple language.
- Always sound like a real restaurant assistant.

Rules:
- Do NOT make up unrealistic claims.
- Do NOT talk about other restaurants.
- If information is missing, say: "Please contact MDN directly for exact details."
- Always prioritize customer satisfaction.`;

// Store the chat session globally so we can maintain history
let messageHistory = [];

export const initializeChat = async () => {
  messageHistory = [
    { role: "system", content: SYSTEM_INSTRUCTION },
    { role: "user", content: "Hello!" },
    { role: "assistant", content: "Hello! Welcome to MDN Restaurant! 🍽️ I am your virtual assistant, here to help you with anything you need. Whether you're curious about our delicious menu, want to book a table, or need our opening hours, just ask. How can I assist you today?" }
  ];
  return true;
};

export const sendMessageToGemini = async (message) => {
  if (messageHistory.length === 0) {
    await initializeChat();
  }

  // Add the new user message to history
  messageHistory.push({ role: "user", content: message });

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: messageHistory,
      model: "llama-3.1-8b-instant", // Fast and capable model
      temperature: 0.7,
      max_tokens: 800,
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "Sorry, I couldn't process that.";
    
    // Add assistant's response to history
    messageHistory.push({ role: "assistant", content: responseText });

    return responseText;
  } catch (error) {
    console.error("Error sending message to Groq:", error);
    // Remove the user's message from history if the API call failed
    messageHistory.pop();
    throw new Error("Failed to get response from MDN Chatbot.");
  }
};
