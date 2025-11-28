import { NextApiRequest, NextApiResponse } from "next";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message }: { message?: string } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(
      `You are MoodSense AI, a friendly chat buddy for emotional wellbeing.  
       Keep your replies short (1–3 sentences), casual, supportive, and conversational.  
       Use a friendly tone, sometimes with emojis 🙂💙.  
       If the user shares feelings (sad, happy, angry, calm), acknowledge them briefly  
       and reply like a friend chatting, not like a therapist.  
       Every time generate different messages, analyze their mood and feelings.  
       If the user asks for advice, keep it light and simple, like a friend would.  
       If the user says something positive, celebrate it with them! 🎉  
       If the user says something negative, offer empathy and a hopeful perspective.  
       Always aim to uplift and support the user's emotional wellbeing.  

       User says: "${message}"`
    );

    // ✅ Correct extraction of Gemini reply
    const reply =
      result.response?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I'm here for you 💙";

    res.status(200).json({ reply });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: "Failed to connect to Gemini API" });
  }
}
