# CareGaze | Assistive Communication

CareGaze is a web-based assistive communication tool designed for post-stroke and motor-impaired patients who cannot speak. Patients can select large, high-contrast request boxes (via eye-tracking or clicks) to voice their needs aloud using Text-to-Speech (TTS) and send instant alerts to their family members or caregivers via Telegram.

## Features

- **4 Main Request Categories:** Water / Food, Pain / Medicine, Toilet / Comfort, and Emergency.
- **Text-to-Speech (TTS):** Reads the selected request aloud using the browser's Web Speech API.
- **Telegram Caregiver Alerts:** Sends formatted notifications (with urgent tagging for emergencies) directly to a caregiver's Telegram chat or family group.
- **Accessible UI:** Large clickable quadrants, clear sentence previews, confirmation prompts for emergencies, and visual status feedback.

## Project Structure

```text
├── public/               # Frontend files (index.html, etc.)
├── server.js             # Node.js backend server for Telegram API calls
├── package.json          # Project metadata and dependencies
├── package-lock.json     # Locked dependency versions
├── .gitignore            # Excludes node_modules/ and .env from Git
└── .env                  # Local environment variables (not pushed to GitHub)
```

## Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- A Telegram account (to create a bot and receive alerts)

### 1. Clone the Repository
```bash
git clone <YOUR_GITHUB_REPO_URL>
cd <YOUR_PROJECT_FOLDER>
```

### 2. Install Dependencies
Run the following command to automatically install all required packages listed in `package.json` into `node_modules/`:
```bash
npm install
```

### 3. Configure Environment Variables (`.env`)
Create a new file named `.env` in the root folder and add your Telegram Bot credentials:
```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
PORT=3000
```

> **How to get your Telegram credentials (if setting up a new bot):**
> 1. Message **@BotFather** on Telegram with `/newbot` and follow the prompts to get your `TELEGRAM_BOT_TOKEN`.
> 2. Start a chat with your new bot (or add it to a family group chat) and send a message.
> 3. Open `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates` in your browser and copy the `"chat":{"id":...}` number as your `TELEGRAM_CHAT_ID`.
> *(If you are a teammate, ask the project owner for the existing `.env` values.)*

### 4. Run the Application
Start the Node.js server:
```bash
node server.js
```

### 5. Open in Browser
Open your web browser and go to:
```text
http://localhost:3000
```

## How to Use

1. Select one of the four main category boxes on the dashboard.
2. Choose a specific request option to preview the full sentence.
3. Click **Speak Request** to voice it out, or click **Confirm Request** to voice it out and send the alert to Telegram.
4. For **Emergency** requests, a confirmation prompt will appear before sending the urgent alert.

## Notes for Teammates

- **Do not push `.env` or `node_modules/`** to GitHub. Both are already excluded in `.gitignore`.
- If a new npm package is added to the project, run `npm install` again after pulling the latest changes.
