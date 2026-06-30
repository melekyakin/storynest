# StoryNest

**Create Safe AI Animated Stories for Your Child**

StoryNest is a production-ready SaaS platform that helps parents, teachers, and educators create personalized, educational animated stories for children using AI — with built-in child safety at every step.

## Features

- **AI Story Generator** — Describe a story; get script, scenes, characters, and narration
- **Character Creator** — Reusable characters with custom appearance and voice
- **18 Story Templates** — Bedtime, brushing teeth, emotions, math, and more
- **Animation Timeline** — Scene-by-scene storyboard with backgrounds, emotions, and SFX
- **AI Voice Narration** — 7 voice types in 6 languages
- **Safety System** — Automatic content filtering and rewriting
- **Child Profiles** — Per-child personalization and learning goals
- **Video Player** — Subtitles, speed control, favorites, download
- **Subscription System** — Free (3/day) and Premium tiers via Stripe
- **Admin Panel** — User management, moderation, analytics
- **Dark/Light Mode** — Full theme support

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion |
| Backend | Next.js API Routes, Prisma ORM |
| Database | PostgreSQL (Supabase) |
| Auth | Clerk |
| Storage | Supabase Storage |
| Payments | Stripe |
| AI | OpenAI GPT-4o, Google Gemini |

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (Supabase recommended)
- Clerk account
- OpenAI API key

### Installation

```bash
# Clone and install
npm install

# Copy environment variables
cp .env.example .env
# Fill in your API keys and database URL

# Set up database
npx prisma generate
npx prisma db push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

### Environment Setup

1. **Clerk** — Create an application at [clerk.com](https://clerk.com), copy publishable and secret keys
2. **Supabase** — Create a project at [supabase.com](https://supabase.com), get database URL and anon key
3. **OpenAI** — Get an API key from [platform.openai.com](https://platform.openai.com)
4. **Stripe** — Set up products and webhooks at [stripe.com](https://stripe.com) (optional for payments)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/            # Parent dashboard
│   │   ├── create/           # Story generator wizard
│   │   ├── library/          # Story library
│   │   ├── characters/       # Character creator
│   │   ├── children/         # Child profiles
│   │   ├── watch/[id]/       # Video player
│   │   └── settings/         # Account settings
│   ├── admin/                # Admin panel
│   └── api/
│       └── stories/          # Story generation API
├── components/
│   ├── landing/              # Landing page sections
│   ├── dashboard/            # Dashboard components
│   └── ui/                   # Reusable UI components
├── lib/
│   ├── ai/                   # AI story generation & safety
│   ├── supabase/             # Supabase clients
│   ├── auth.ts               # User management
│   └── constants.ts          # App constants & templates
└── types/                    # TypeScript types
```

## Safety System

Every story goes through a multi-layer safety check:

1. **Prompt validation** — User input screened before generation
2. **Pattern matching** — Regex-based unsafe content detection
3. **AI moderation** — GPT-4o-mini safety review
4. **Content rewriting** — Unsafe elements replaced with child-friendly alternatives
5. **Admin review** — Flagged content queue for human moderation

## Subscription Plans

| Feature | Free | Premium |
|---------|------|---------|
| Stories/day | 3 | Unlimited |
| Video quality | 720p | 1080p HD |
| Watermark | Yes | No |
| Premium voices | No | Yes |
| Character memory | No | Yes |
| Price | $0 | $9.99/mo |

## Demo Mode

Without API keys configured, the app runs in demo mode with pre-generated sample stories. Add your `OPENAI_API_KEY` and database connection for full functionality.

## License

Private — All rights reserved.
