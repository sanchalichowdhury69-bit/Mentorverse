
# ✨ MENTORVERSE

### Your AI-powered personal learning universe.

MENTORVERSE is an AI-powered learning platform designed to make education more accessible, interactive and personalised.

Our mission is to help students learn smarter, understand difficult concepts and explore their curiosity with the help of artificial intelligence.

## 🚀 Features

- AI-powered study assistant
- Interactive text conversations
- Browser-based voice input
- AI responses with spoken playback
- Personalised educational explanations
- Modern, responsive interface
- Database structure prepared for learning progress
- Secure server-side AI integration

## 🛠️ Technology Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- OpenAI API
- PostgreSQL-compatible SQL schema
- Lucide React

## 📁 Project Structure

```text
mentorverse/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── mentor-app.tsx
├── database/
│   └── schema.sql
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── .gitignore
├── .env.example
└── README.md
```

## ⚙️ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file:

```env
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4.1-mini
```

Never commit `.env.local` or expose your API key publicly.

### 3. Start development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🔐 Security

API credentials must remain server-side and should never be committed to the public repository.

## 🗺️ Future Roadmap

- Image-based question solving
- Document and PDF analysis
- Video learning support
- User authentication
- Cloud-based chat history
- Personalised learning dashboard
- AI-generated quizzes
- Progress tracking
- Multilingual learning support

## 🎯 Vision

To build a learning universe where every student has access to an intelligent mentor, personalised guidance and the confidence to achieve more.

---

**MENTORVERSE — Learn smarter. Dream bigger.**
