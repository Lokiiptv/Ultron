# ULTRON — Personal Voice-First AI Command Center ⚡

> **A futuristic, voice-first AI assistant and creator command center built for high-throughput content creators.**  
> Designed with a dark space HUD aesthetic, glowing orange + blue **Core Orb**, glass panels, crisp light cards, and real production API adapters.

---

## 🚀 Features at a Glance

1. **Zero-Config DEMO MODE**: Runs seamlessly out of the box with realistic mock creator data ("Beyond The Unknown", 46.2K subscribers). Never crashes if an API key is absent.
2. **The Core Orb**: SVG/Canvas HUD orb that reacts dynamically to voice states (`idle`, `listening`, `thinking`, `speaking`) and pulses with real audio amplitude via the Web Audio `AnalyserNode`.
3. **Voice Input & "Hey Ultron" Wake Word**: Browser Web Speech API (`webkitSpeechRecognition`) tuned for `en-IN` (Hinglish-friendly) with a continuous wake-word listener.
4. **Low-Latency Streaming Voice (ElevenLabs)**: Sentences streamed as MP3 directly to the browser for instant auditory replies.
5. **Human-in-the-Loop Safety Approvals**: Ultron **asks before risky actions** (uploading/publishing videos, comment replies, external calendar invites, note-taker bots). Shows an interactive **Approve / Edit / Cancel** card.
6. **YouTube Creator Lab**:
   - Live KPI tiles (Views, Watch hours, Subscribers, Avg view duration with 28/60/90 day toggle).
   - Area chart comparing Views & Net Subscribers.
   - Monetization progress tracker (1,000 subs & 4,000 watch hours).
   - Video Ideas, Script Lab (hooks, timestamps, title candidates, tags), and AI Comment replies.
7. **Meetings & Recall.ai Note-Taker**:
   - Google Calendar sync with Google Meet links.
   - Autonomous note-taker bot with explicit transparent AI identity (`"Ultron (AI Note-Taker Assistant)"`).
   - Post-meeting decision synthesis & one-click task conversion.
8. **Telephony & Receptionist**:
   - Call logs with caller classification (`Brand deal`, `Personal`, `Spam`, `Agency`).
   - Configurable AI receptionist greeting and live audio waveform.
9. **Market Research (NSE / BSE / NASDAQ)**:
   - Live quotes, candlestick chart + 50-DMA overlay.
   - Indicators calculated in TypeScript code: **RSI(14)**, **SMA(50)**, **SMA(200)**.
   - Neutral Gemini AI technical notes with permanent compliance disclaimer.
10. **Neural Long-Term Memory**:
    - Persistent creator facts, rules, and preferences injected directly into the Gemini reasoning loop.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS, CSS 3D Perspective Grid, Custom HUD Shaders
- **Brain**: Google Gemini (`@google/genai`) with function calling & tool registries
- **Voice**: ElevenLabs REST API + Web Speech API
- **Charts**: Recharts
- **Icons**: Lucide React
- **Database / Memory**: Supabase Postgres (optional) or persistent client cache

---

## 📦 Quick Start Guide (Beginner Friendly)

### 1. Prerequisites
- Install **Node.js LTS** (version 20 or higher) from [nodejs.org](https://nodejs.org/).
- A modern web browser (Chrome, Edge, or Brave recommended for full Web Speech API support).

### 2. Clone & Install
```bash
git clone <your-repo-url>
cd wise-bose
npm install
```

### 3. Run in Demo Mode (Zero Keys Needed)
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser. Ultron is immediately operational in **DEMO MODE**!

---

## 🔑 Activating Live APIs (Plugging In Keys)

To transition modules from `DEMO` to `LIVE`, create a `.env.local` file by copying the template:

```bash
cp .env.example .env.local
```

### 1. Google Gemini AI (Brain)
1. Go to [Google AI Studio](https://aistudio.google.com/).
2. Click **Get API key** and generate a new key.
3. In `.env.local`, set:
   ```env
   GEMINI_API_KEY=AIzaSy...
   GEMINI_MODEL=gemini-2.5-flash
   ```

### 2. ElevenLabs (Voice Output)
1. Sign up at [elevenlabs.io](https://elevenlabs.io/).
2. Copy your API key from **Profile -> API Keys**.
3. Choose or clone a voice (default: `21m00Tcm4TlvDq8ikWAM`).
4. In `.env.local`, set:
   ```env
   ELEVENLABS_API_KEY=sk_...
   ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM
   ELEVENLABS_MODEL_ID=eleven_multilingual_v2
   ```

### 3. Google OAuth & YouTube / Calendar APIs
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a project and enable these 3 APIs:
   - **YouTube Data API v3**
   - **YouTube Analytics API v2**
   - **Google Calendar API v3**
3. Navigate to **APIs & Services -> OAuth consent screen**:
   - Set user type to **External**.
   - Add your own email under **Test Users**.
4. Go to **Credentials -> Create Credentials -> OAuth client ID**:
   - Application type: **Web application**.
   - Authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google`
     - `https://<your-app>.vercel.app/api/auth/callback/google`
5. In `.env.local`, set:
   ```env
   AUTH_SECRET=any_random_32_character_string
   ALLOWED_EMAIL=your-email@gmail.com
   GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-...
   ```

### 4. Supabase (Long-Term Memory & Audit Logs - Optional)
1. Create a project at [supabase.com](https://supabase.com/).
2. Run the SQL script from `/supabase/schema.sql` in the **SQL Editor**.
3. In `.env.local`, set:
   ```env
   SUPABASE_URL=https://xyz.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```

---

## 🚢 Deploying to Vercel

1. Push your code to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Under **Environment Variables**, paste the values from `.env.local`.
4. Deploy! Next.js will build and serve Ultron globally on edge infrastructure.

---

## ❓ Troubleshooting Guide

### 1. `redirect_uri_mismatch`
- **Cause**: The redirect URL configured in your Google Cloud Console does not match your current host.
- **Fix**: Open Google Cloud Console -> Credentials -> Your OAuth Client -> add `http://localhost:3000/api/auth/callback/google` for local development, and `https://<your-vercel-domain>.vercel.app/api/auth/callback/google` for production.

### 2. `403 accessNotConfigured`
- **Cause**: YouTube Data API v3 or Calendar API is not enabled in your Google Cloud project.
- **Fix**: In Google Cloud Console, visit **APIs & Services -> Library**, search for "YouTube Data API v3", and click **Enable**. Repeat for "YouTube Analytics API" and "Google Calendar API".

### 3. `429 Too Many Requests / Quota Exceeded`
- **Cause**: Exceeded free rate limits.
- **Fix**: Ultron includes client-side analytics caching (10-minute TTL) and API rate limiting (30 requests/minute). If you hit provider limits, Ultron backs off cleanly and continues serving cached insights.

### 4. "Voice not available for free users"
- **Cause**: Certain custom ElevenLabs voice clones require paid tier access.
- **Fix**: Use the standard default voice ID (`21m00Tcm4TlvDq8ikWAM` or `EXAVITQu4vr4xnSDxMaL`) which works on standard tiers.

### 5. Microphone or Wake Word Not Triggering
- **Cause**: Browser security policy blocks Web Speech API on unencrypted origins.
- **Fix**: The Web Speech API (`webkitSpeechRecognition`) requires either `http://localhost:3000` or a secure `https://` origin. Ensure your microphone permissions are granted in the browser address bar.

---

## 📜 Compliance & Safety Note

- **Stocks**: Automated technical research only. **Not financial advice**. Ultron contains no brokerage connectivity, cannot execute trades, and does not provide buy/sell recommendations.
- **Transparency**: Autonomous meeting bots and telephony receptionists always introduce themselves as AI assistants.
- **Human Approval**: Ultron never uploads videos, modifies calendar invites, or posts replies without human approval.
