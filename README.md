# 🚀 Sarthak's AI Chatbot (Groq Powered)

A modern full-stack AI chatbot built with **Next.js** and powered by **Groq's LLaMA 3.1 models**.

This project demonstrates real-world full-stack development including:

- Secure API handling
- Serverless backend integration
- Modern UI/UX design
- Production deployment
- Environment variable security

---

## 🌍 Live Demo

🔗 https://sarthaks-bot.vercel.app

---

## ✨ Features

- 🧠 AI Chat powered by Groq (LLaMA 3.1)
- ⚡ Serverless API using Next.js API Routes
- 🎨 Modern SaaS-style UI
- 🌙 Dark / Light mode toggle
- 💬 Typing indicator animation
- 🔄 Auto-scroll chat behavior
- 📱 Fully responsive design
- 🔐 Secure environment variable management
- 🚀 One-click deployment on Vercel

---

## 🛠 Tech Stack

| Layer        | Technology Used |
|-------------|-----------------|
| Frontend     | Next.js (React) |
| Backend      | Next.js API Routes |
| AI Provider  | Groq API |
| Model        | LLaMA 3.1 |
| Styling      | Custom CSS (Glassmorphism UI) |
| Deployment   | Vercel |

---

User
↓
Next.js Frontend
↓
Next.js API Route (/api/chat)
↓
Groq API (LLaMA 3.1 Model)
↓
Response back to User


The API key is securely stored as an environment variable and never exposed to the frontend.

---

## 📂 Project Structure

.
├── pages/
│ ├── api/
│ │ └── chat.js # Serverless backend logic
│ ├── index.js # Main UI
│ └── _app.js # App wrapper
├── styles/
│ └── globals.css # Global styling
├── package.json
├── next.config.js
├── .env.example
└── README.md


---

## ⚙️ Local Development Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Sarthak451/sarthaks-bot.git
cd sarthaks-bot

2️⃣ Install Dependencies
npm install

3️⃣ Create Environment File

Create a file in the root directory:

.env.local


Add your Groq API key:

GROQ_API_KEY=your_groq_api_key_here


⚠️ Do NOT commit .env.local

4️⃣ Run Development Server
npm run dev


Open:

http://localhost:3000

## 🧠 How It Works

