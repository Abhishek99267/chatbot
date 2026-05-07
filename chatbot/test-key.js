import 'dotenv/config';   // Loads variables from .env
import { GoogleGenerativeAI } from '@google/generative-ai';

// Read API key from environment variables
const API_KEY = process.env.GOOGLE_API_KEY;

if (!API_KEY) {
  console.error("No API key provided. Please set GOOGLE_API_KEY in your .env file.");
  process.exit(1);
}

async function testKey() {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello");

    console.log("✅ Success! API Key is valid.");
    console.log("Response:", result.response.text());
  } catch (error) {
    console.error("❌ API Key Test Failed:", error.message);
  }
}

testKey();
