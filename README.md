# AI Quiz Generator

A complete, production-ready AI Quiz Generator web app. This is an SEO-driven SaaS tool with built-in viral distribution.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- OpenAI API (gpt-4o-mini for quiz generation)
- localStorage for quiz state persistence
- API routes for quiz generation

## Features

1. **AI Quiz Generation Engine**
   - API route at /api/generate
   - Quiz types: personality, trivia, knowledge test, lead generation
   - Returns 5-10 questions with multiple choice answers, explanations, and scoring logic

2. **Quiz Taking Experience**
   - Clean, animated quiz interface
   - One question at a time with progress bar
   - Multiple choice with instant feedback
   - Score tracking in real-time
   - Mobile-responsive design

3. **Email Capture Gate (Lead Gen Funnel)**
   - After completing quiz, show email capture form BEFORE revealing results
   - Fields: name, email
   - Skip option available

4. **Shareable Results Pages**
   - Dynamic results page at /results/[id]
   - Shows score, performance breakdown
   - Personalized message based on score tier
   - Social sharing buttons
   - Dynamic OG meta tags

5. **Embeddable Widget**
   - /embed/[id] route
   - Renders quiz in iframe-friendly format
   - Minimal chrome, works at any width

6. **Programmatic SEO Pages**
   - /quiz/[category] dynamic route
   - 30+ pre-defined categories
   - JSON-LD structured data

7. **Landing Page**
   - Hero section
   - How it works
   - Feature grid
   - Category grid

8. **Dashboard**
   - List of created quizzes
   - Stats (views, completions, leads)
   - Share/embed actions

## Getting Started

1. Clone the repository
2. Copy .env.example to .env.local and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## Build

```bash
npm run build
```

The static export will be generated in the `dist` folder.

## Project Structure

```
ai-quiz-generator/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── quiz/[category]/page.tsx
│   ├── play/[id]/page.tsx
│   ├── results/[id]/page.tsx
│   ├── embed/[id]/page.tsx
│   ├── dashboard/page.tsx
│   └── api/generate/route.ts
├── components/
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── CategoryGrid.tsx
│   ├── Footer.tsx
│   ├── QuizPlayer.tsx
│   ├── EmailCapture.tsx
│   ├── ShareButtons.tsx
│   ├── EmbedCode.tsx
│   └── QuizCard.tsx
├── lib/
│   ├── types.ts
│   ├── openai.ts
│   ├── storage.ts
│   └── quiz-data.ts
├── public/
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## License

MIT