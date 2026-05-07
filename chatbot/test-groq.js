import 'dotenv/config';   // Automatically loads variables from .env
import Groq from 'groq-sdk';

// Read API key from environment variables
const API_KEY = process.env.GROQ_API_KEY;

if (!API_KEY) {
  console.error("No API key provided. Please set GROQ_API_KEY in your .env file.");
  process.exit(1);
}

async function testKey() {
  try {
    const groq = new Groq({ apiKey: API_KEY });
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: "Hello" }],
      model: "llama3-8b-8192",
      temperature: 0.7,
      max_tokens: 10,
    });

    console.log("✅ Success! API Key is valid.");
    console.log("Response:", chatCompletion.choices[0]?.message?.content);
  } catch (error) {
    console.error("❌ API Key Test Failed:", error.message);
  }
}

testKey();
