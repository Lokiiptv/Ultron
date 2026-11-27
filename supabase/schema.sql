-- ULTRON — Personal AI Assistant Supabase Schema
-- Run this in your Supabase SQL Editor to initialize persistent tables

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Memories Table (Long-Term Creator RAG)
CREATE TABLE IF NOT EXISTS public.memories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  category TEXT DEFAULT 'Personal',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tasks Table
CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  due_at TEXT,
  done BOOLEAN DEFAULT FALSE,
  source TEXT DEFAULT 'Ultron Assistant',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Approvals Table (Human-in-the-Loop Safety Gates)
CREATE TABLE IF NOT EXISTS public.approvals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tool TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT,
  payload JSONB NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'edited')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  decided_at TIMESTAMPTZ
);

-- 5. Action Log Table (Immutable Security & Tool Audit)
CREATE TABLE IF NOT EXISTS public.action_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tool TEXT NOT NULL,
  input JSONB NOT NULL,
  result JSONB,
  ok BOOLEAN DEFAULT TRUE,
  needs_approval BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Calls Table (AI Receptionist & Inbound Call Records)
CREATE TABLE IF NOT EXISTS public.calls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caller TEXT NOT NULL,
  phone TEXT,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  duration_s INTEGER DEFAULT 0,
  summary TEXT,
  intent TEXT CHECK (intent IN ('Brand deal', 'Personal', 'Spam', 'Collab', 'Agency')),
  raw JSONB
);

-- 7. Meetings Table (Calendar Events & Recall.ai Note-Taker Transcripts)
CREATE TABLE IF NOT EXISTS public.meetings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id TEXT,
  bot_id TEXT,
  title TEXT,
  status TEXT DEFAULT 'idle' CHECK (status IN ('idle', 'joining', 'in_call', 'done')),
  meet_url TEXT,
  transcript TEXT,
  summary TEXT,
  action_items JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Watchlist Table (Market Technical Analysis)
CREATE TABLE IF NOT EXISTS public.watchlist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ticker TEXT NOT NULL UNIQUE,
  name TEXT,
  exchange TEXT CHECK (exchange IN ('NSE', 'BSE', 'NASDAQ', 'NYSE')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Row Level Security (RLS) Configuration
-- Turn on RLS for all tables so server routes using the SUPABASE_SERVICE_ROLE_KEY have exclusive access
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.action_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.watchlist ENABLE ROW LEVEL SECURITY;

-- Allow only the service role full access
CREATE POLICY "Service Role Full Access Memories" ON public.memories FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service Role Full Access Tasks" ON public.tasks FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service Role Full Access Approvals" ON public.approvals FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service Role Full Access ActionLog" ON public.action_log FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service Role Full Access Calls" ON public.calls FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service Role Full Access Meetings" ON public.meetings FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service Role Full Access Watchlist" ON public.watchlist FOR ALL USING (auth.role() = 'service_role');
