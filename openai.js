// Bridge between this app and the OpenAI Chat Completions API.
// Requires Node.js 18+ (built-in fetch).

const DEFAULT_BASE_URL = "https://api.openai.com/v1";

const SYSTEM_PROMPT =
  "You are a helpful assistant that answers software development questions " +
  "clearly and concisely, using short lists or examples where they help.";

class OpenAIAPI {
  static async generateResponse(userMessage, conversationHistory = []) {
    const apiKey = process.env.OPENAI_API_KEY;
    const baseUrl = (process.env.OPENAI_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
    const endpoint = `${baseUrl}/chat/completions`;

    let responseData;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [{ role: "system", content: SYSTEM_PROMPT }]
            .concat(conversationHistory)
            .concat([{ role: "user", content: userMessage }]),
          // 150 (the lab's value) cut answers off mid-sentence
          max_tokens: Number(process.env.OPENAI_MAX_TOKENS) || 500,
        }),
      });
      responseData = await response.json();
    } catch (err) {
      console.error("Error: could not reach the OpenAI API:", err.message);
      return "Sorry, I couldn't reach the AI service. Please try again.";
    }

    // Check the response shape BEFORE reading from it
    // (the lab's version logged choices[0] first and crashed on any API error)
    const message = responseData?.choices?.[0]?.message;
    if (message && message.content) {
      console.log("Response from OpenAI API:", message);
      return message.content;
    }

    console.error("Error: No valid response from OpenAI API:", JSON.stringify(responseData));
    const apiError = responseData?.error?.message;
    return apiError
      ? `Sorry, the AI service returned an error: ${apiError}`
      : "Sorry, I couldn't understand that.";
  }
}

module.exports = { OpenAIAPI };
