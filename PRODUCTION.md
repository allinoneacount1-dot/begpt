# BEGPT — Production Build Config

## Build
- Node.js 20+
- Framework: Vite 6 (React + TypeScript)
- Package Manager: npm

## Environment Variables
Required in production:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_OPENROUTER_API_KEY`

## Vercel Deploy
```bash
npx vercel --prod
```

## Docker Deploy
```bash
docker build -t begpt .
docker run -p 80:80 begpt
```

## Supabase Edge Functions
Deploy edge functions:
```bash
supabase functions deploy chat-ai
supabase functions deploy scan-token
supabase functions deploy stripe-webhook
```
