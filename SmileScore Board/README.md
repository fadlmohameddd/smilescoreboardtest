# Internal Product Hub

A simple, modular, and scalable internal tool for managing product feedback, roadmaps, changelogs, and documentation.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **AI**: OpenAI API

## Setup Instructions

### 1. Install Dependencies
Run the following command to install the required packages:

```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file in the root directory (if not already present):

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

### 3. Database Setup
Go to your Supabase Dashboard -> SQL Editor and run the contents of `supabase/schema.sql`.
This will create the necessary tables (products, requests, docs, changelogs) and set up Row Level Security (RLS) policies.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- **Products**: Manage multiple products from a single dashboard.
- **Requests**: Track feedback and feature requests. Move them through statuses (Inbox -> Done).
- **Roadmap**: Visual view of what is Planned and In Progress.
- **Docs**: Internal or public documentation with markdown support.
- **Changelog**: Publish release notes and updates.
- **AI Integration**: Use AI to refine feedback or rewrite content (requires OpenAI Key).

## Folder Structure

- `app/`: Next.js App Router pages and layouts.
- `app/actions/`: Server Actions for database mutations.
- `app/components/`: Reusable UI components.
- `utils/supabase/`: Supabase client and server helpers.
