# PromptHub

PromptHub is the central community for Generative AI & Prompt Engineers. It is a platform where prompt engineers can share techniques, discover what works across major AI models (GPT-4o, Claude, Midjourney, Stable Diffusion, etc.), and build their reputation.

## 🚀 Features

- **Authentication System** - Secure Login and Sign-up screens integrated with your backend.
- **Dynamic Feed** - Browse, search, and filter prompts by specific tags and AI models.
- **Create Posts** - Share your custom prompt engineering insights with the community.
- **Topic Filtering** - Easily explore models and techniques like Chain-of-Thought, RAG, Fine-tuning, and LLM Ops.
- **Database Integration** - Data operations configured for Supabase via its REST API endpoint.

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Forms**: React Hook Form

## 📦 Installation & Setup

1. Install all dependencies:
   ```bash
   npm install
   ```

2. Configure your environment variables in `.env`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.your-project.supabase.co:5432/postgres"
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   
4. Open [http://localhost:4028](http://localhost:4028) in your browser.

## 📁 Key Project Structure

- `/src/app/homepage` - Landing page components including the hero section, topics grid, and CTAs.
- `/src/app/sign-up-login-screen` - User authentication forms (Login / Create Account).
- `/src/app/blog-feed` - The core application feed where community posts are displayed, searched, and created.
- `/src/components` - Shared UI components (e.g., Topbar, AppLogo).
- `/src/lib/auth.ts` - Core authentication and data fetching logic wrapper for the Supabase REST API.

## 🤝 Contributing

Contributions, issues, and feature requests are always welcome to help grow the PromptHub community!