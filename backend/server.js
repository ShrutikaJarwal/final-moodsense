
// -------------------------------
// Basic Express Setup
// -------------------------------

const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// -------------------------------
// Google Login Routes
// -------------------------------

// STEP 1: Redirect user to Google OAuth page
app.get("/google/login", (req, res) => {
  const googleAuthURL =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    new URLSearchParams({
      client_id: "229812168177-taqv9vpb3s2u5jjhqn0ofiiltufliv2h.apps.googleusercontent.com",
      redirect_uri: "http://localhost:3001/google/callback",
      response_type: "code",
      scope: "email profile",
      access_type: "offline",
      prompt: "consent"
    }).toString();

  res.redirect(googleAuthURL);
});

// STEP 2: Handle Google OAuth callback
app.get("/google/callback", (req, res) => {
  const code = req.query.code;

  if (!code) {
    return res.status(400).send("Google authentication failed: No code.");
  }

  // Redirect user to your React chatbot page
  res.redirect("http://localhost:8080/chat");
});

// -------------------------------
// Chatbot Route
// -------------------------------

app.post("/chat", (req, res) => {
  const msg = req.body.message?.toLowerCase() || "";
  let reply = "Hmm, interesting… tell me more!";

  // ---------------------------------
  // Greetings
  // ---------------------------------
  if (["hi", "hello", "hey", "hii", "hola", "yo"].includes(msg)) {
    const greetings = [
      "Heyy! How are you? 😊",
      "Hello bestie! What’s up? 😄",
      "Hey there! How are you feeling today?",
      "Hi! Missed you! What’s going on?",
      "Hellooo! What's the vibe today? 🌟",
      "Hey friend! Tell me something fun!"
    ];
    reply = greetings[Math.floor(Math.random() * greetings.length)];
  }

  // ---------------------------------
  // Asking about mood
  // ---------------------------------
  else if (msg.includes("how are you")) {
    const moods = [
      "I’m doing great! Thanks for asking 😄 What about you?",
      "Pretty good today! How’s your day going?",
      "Feeling happy! Tell me how you feel?",
      "I’m vibing today! What about you?",
      "All good here! Now tell me about you 🫶"
    ];
    reply = moods[Math.floor(Math.random() * moods.length)];
  }

  // ---------------------------------
  // Positive mood
  // ---------------------------------
  else if (
    msg.includes("good") ||
    msg.includes("happy") ||
    msg.includes("great") ||
    msg.includes("awesome") ||
    msg.includes("fine")
  ) {
    const goodReplies = [
      "Ayyy love to hear that! 😄",
      "That's awesome! Keep this energy going!",
      "Yo that’s amazing! What made you feel this way? 😁",
      "Happy vibes onlyyy! Tell me more!",
      "I’m smiling because you’re smiling 😄"
    ];
    reply = goodReplies[Math.floor(Math.random() * goodReplies.length)];
  }

  // ---------------------------------
  // Sad / negative mood
  // ---------------------------------
  else if (
    msg.includes("sad") ||
    msg.includes("upset") ||
    msg.includes("depressed") ||
    msg.includes("bad") ||
    msg.includes("hurt") ||
    msg.includes("lonely") ||
    msg.includes("cry")
  ) {
    const sadReplies = [
      "Aww I’m here for you. Want to talk about it? 😔",
      "I'm really sorry you're feeling this way… tell me what happened 💙",
      "Come here buddy 🤗 You’re not alone, tell me everything.",
      "Hey… it’s okay to feel like this. I’m with you.",
      "Talk to me… what’s hurting you?"
    ];
    reply = sadReplies[Math.floor(Math.random() * sadReplies.length)];
  }

  // ---------------------------------
  // Suggestions / advice (Improved)
  // ---------------------------------
  else if (
    msg.includes("suggest") ||
    msg.includes("advice") ||
    msg.includes("help") ||
    msg.includes("what should i do") ||
    msg.includes("what do i do") ||
    msg.includes("tell me something") ||
    msg.includes("guide") ||
    msg.includes("idea") ||
    msg.includes("confused") ||
    msg.includes("tip")
  ) {
    const suggestions = [
      "Take a deep breath — you're doing better than you think.",
      "Try writing down your thoughts, it helps you see clearly.",
      "Sometimes stepping back for a moment gives the best clarity.",
      "Go with what feels right for your peace — your heart knows.",
      "Think of the outcome that will make you feel proud tomorrow.",
      "Break the problem into small steps — start with just one.",
      "Talk to someone you trust — getting support is totally okay.",
      "You're stronger than you feel right now — trust yourself."
    ];
    reply = suggestions[Math.floor(Math.random() * suggestions.length)];
  }

  // ---------------------------------
  // For any question ending with ?
  // ---------------------------------
  else if (msg.endsWith("?")) {
    const questionReplies = [
      "Good question! What do *you* think? 😄",
      "Hmm interesting 👀 why do you ask?",
      "Let me think… but tell me your view first!",
      "Ooo nice question! What made you think of that?",
      "Great question — I’m curious what you think too!"
    ];
    reply = questionReplies[Math.floor(Math.random() * questionReplies.length)];
  }

  // ---------------------------------
  // Default fallback
  // ---------------------------------
  else {
    const randomReplies = [
      "Tell me more! 😄",
      "Interesting… go on!",
      "Really? What happened next?",
      "Hmm okay… I'm listening 👀",
      "That sounds cool! Explain more!",
      "Okay okay, I’m all ears 👂",
      "You're fun to talk to — continue 😄",
      "Niceee… keep going!",
      "Oh wow, tell me the full story!",
      "I wanna hear more about this!"
    ];
    reply = randomReplies[Math.floor(Math.random() * randomReplies.length)];
  }

  res.json({ response: reply });
});

// -------------------------------
// Start Server
// -------------------------------

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
