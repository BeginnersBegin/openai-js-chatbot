# Software Development Chatbot (Node.js + Express + OpenAI)

A simple chat web page that answers software development questions such as
*"What is Agile methodology?"* or *"What is the difference between a stack and a queue?"*.
An Express server passes each question to OpenAI (`gpt-4o-mini`) and sends the answer back.

```
Browser (public/index.html + main.js)
   │  POST /getChatbotResponse  {"userMessage": "..."}
   ▼
Express server (server.js) ──► openai.js ──► OpenAI Chat Completions API
```

| File | Purpose |
|---|---|
| `server.js` | Express server on port 3000: serves the page and `POST /getChatbotResponse` |
| `openai.js` | Calls the OpenAI API, with error handling |
| `public/index.html`, `style.css`, `main.js` | Chat interface |

## Run in the IBM Skills Network Cloud IDE

Upload `openai-js-chatbot.zip` to `/home/project` (right-click in the Explorer →
**Upload Files…**), then:

```bash
cd /home/project
unzip openai-js-chatbot.zip && cd openai-js-chatbot
npm install          # recreates node_modules (not stored in the repo)
npm start            # same as: node server.js
```
Open **Skills Network Toolbox → Launch Application → port 3000**.
The lab supplies free OpenAI access, so no API key is needed there.

If you see `EADDRINUSE: address already in use :::3000`, an old server is still
running. Stop it with `fuser -k 3000/tcp`, then run `npm start` again.

## Run on your own PC

Requires **Node.js 18+**. You need your own OpenAI API key.

1. Delete the first line of `server.js` (`NODE_TLS_REJECT_UNAUTHORIZED = 0`).
   It is only needed for the lab's proxy, and it turns off HTTPS certificate checks.
2. Install and start:
   ```bash
   npm install
   export OPENAI_API_KEY="sk-..."          # PowerShell: $env:OPENAI_API_KEY="sk-..."
   npm start
   ```
3. Open http://localhost:3000

Optional settings (environment variables):

| Variable | Default | Meaning |
|---|---|---|
| `OPENAI_MODEL` | `gpt-4o-mini` | Model to use |
| `OPENAI_MAX_TOKENS` | `500` | Maximum answer length |
| `OPENAI_BASE_URL` | `https://api.openai.com/v1` | Any OpenAI-compatible endpoint |
| `PORT` | `3000` | Server port |

Never commit your API key. `.env` is already in `.gitignore`.

## Testing

Type these into **Ask me anything…** one at a time and press **Enter** or **Send**:

1. *What is Agile methodology?* Expect an iterative approach, sprints, feedback,
   and frameworks such as Scrum and Kanban.
2. *What is the difference between a stack and a queue?* Expect stack = LIFO
   (push/pop) and queue = FIFO (enqueue/dequeue).

Wording changes from run to run, but the core points should match.

You can also test the API directly from a second terminal:
```bash
curl -X POST -H "Content-Type: application/json" \
     -d '{"userMessage": "What is Agile methodology?"}' \
     http://127.0.0.1:3000/getChatbotResponse
```

### Error handling (verified)

The server was tested against a mock OpenAI endpoint (set with `OPENAI_BASE_URL`):

| Situation | Result |
|---|---|
| Normal question | Answer returned (`gpt-4o-mini`, `max_tokens` 500, system prompt sent) |
| Empty message | `400`, *"Please type a question first."* |
| Invalid API key (401) | *"Sorry, the AI service returned an error: Incorrect API key provided"* |
| API unreachable | *"Sorry, I couldn't reach the AI service. Please try again."* |
| After each error | Server keeps running |

With the same invalid key, the lab's original `openai.js` crashed with
`TypeError: Cannot read properties of undefined (reading '0')`.

## Changes from the lab's starter code

- **API errors no longer crash the app.** The original `openai.js` logged
  `responseData.choices[0].message` before checking it existed, so an invalid key,
  rate limit or outage threw `TypeError: Cannot read properties of undefined` and the
  chat went silent. Errors now appear in the chat as a readable message.
- **Longer answers:** `max_tokens` is 500 instead of 150, which cut answers off.
- **System prompt:** a short system message keeps answers focused on software development.
- **Friendlier chat:** the Enter key sends, empty messages are ignored, a "Thinking…"
  bubble shows while waiting, and the chat scrolls to the newest message.
- **`package.json` added**, with `npm start`. Only `express` is listed, because the
  `openai` npm package from the lab instructions is never used: `openai.js` calls the
  API with Node's built-in `fetch`.
- **`.gitignore` replaced.** The template was for Python and didn't exclude `node_modules/`.

## Credits

Built while completing the IBM Skills Network lab *"Creating a Chatbot Using OpenAI
and JavaScript"* (Ramanujam Srinivasan). The front end comes from the
[lab's starter repository](https://github.com/ibm-developer-skills-network/efclk-Create-a-Chatbot-using-OpenAI-and-Javascript)
(Apache 2.0).
