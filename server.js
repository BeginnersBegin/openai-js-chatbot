// Skills Network lab only: the lab's free OpenAI access goes through a proxy
// whose certificate Node does not trust, so the lab disables TLS verification.
// This weakens security for ALL HTTPS requests from this process. When running
// with your own OpenAI key outside the lab, delete this line.
process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = 0;

const express = require("express");
const path = require("path");
const { OpenAIAPI } = require("./openai");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/getChatbotResponse", async (req, res) => {
  const userMessage = (req.body?.userMessage || "").trim();
  if (!userMessage) {
    return res.status(400).json({ chatbotResponse: "Please type a question first." });
  }

  try {
    // Use OpenAI API to generate a response
    const chatbotResponse = await OpenAIAPI.generateResponse(userMessage);
    // Send the response back to the client
    res.json({ chatbotResponse });
  } catch (err) {
    console.error("Unexpected error:", err);
    res.status(500).json({ chatbotResponse: "Sorry, something went wrong on the server." });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
