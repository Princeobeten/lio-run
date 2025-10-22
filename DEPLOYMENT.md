# 🚀 Deployment Guide

This guide will help you deploy LiWu Run to production.

## Vercel Deployment (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Step 1: Prepare Your Repository

1. Make sure your code is pushed to GitHub, GitLab, or Bitbucket
2. Ensure `.env.local` is in your `.gitignore` (it already is)

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in
3. Click "New Project"
4. Import your repository
5. Configure your project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### Step 3: Add Environment Variables

In the Vercel project settings, add these environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Step 4: Deploy

Click "Deploy" and wait for the build to complete!

Your game will be live at `https://your-project.vercel.app`

---

## Alternative: Netlify Deployment

### Step 1: Build Configuration

Create a `netlify.toml` file:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Step 2: Deploy

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your Git repository
4. Add environment variables in Site Settings → Environment Variables
5. Deploy!

---

## Alternative: Docker Deployment

### Step 1: Create Dockerfile

```dockerfile
FROM node:20-alpine AS base

# Install dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Build the application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Step 2: Update next.config.mjs

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
};

export default nextConfig;
```

### Step 3: Build and Run

```bash
docker build -t lio-run .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=your-url \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key \
  lio-run
```

---

## Post-Deployment Steps

### 1. Configure Supabase

Update your Supabase project settings:

1. Go to Authentication → URL Configuration
2. Add your production URL to:
   - Site URL
   - Redirect URLs

Example:
```
Site URL: https://your-game.vercel.app
Redirect URLs: https://your-game.vercel.app/**
```

### 2. Test Authentication

1. Visit your deployed site
2. Try registering a new account
3. Test login/logout
4. Play a game and verify score saving

### 3. Enable Email Confirmation (Optional)

In Supabase → Authentication → Email Auth:
- Toggle "Enable email confirmations" if desired
- Customize email templates

---

## Environment Variables Reference

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Supabase → Settings → API |

⚠️ **Important**: Never commit these values to Git!

---

## Performance Optimization

### 1. Enable Caching

Vercel automatically caches static assets. For API routes:

```typescript
export const revalidate = 60; // Revalidate every 60 seconds
```

### 2. Image Optimization

Next.js automatically optimizes images. Make sure to use the `<Image>` component:

```tsx
import Image from 'next/image'
```

### 3. Bundle Analysis

Analyze your bundle size:

```bash
npm install -D @next/bundle-analyzer
```

---

## Monitoring

### Vercel Analytics

Enable Vercel Analytics in your project dashboard for:
- Real-time visitor data
- Performance metrics
- Error tracking

### Supabase Monitoring

Check your Supabase dashboard for:
- Active users
- Database queries
- API usage
- Storage usage

---

## Troubleshooting

### Build Errors

**Problem**: Build fails with TypeScript errors
- **Solution**: Run `npm run build` locally to catch errors before deploying

**Problem**: Environment variables not working
- **Solution**: Make sure variable names start with `NEXT_PUBLIC_` for client-side access

### Runtime Errors

**Problem**: 3D scene not rendering
- **Solution**: Check browser console. Some browsers may not support WebGL 2.0

**Problem**: Authentication not working
- **Solution**: Verify Supabase URL configuration includes your production domain

### Performance Issues

**Problem**: Slow initial load
- **Solution**: Enable Vercel Edge Network and ensure assets are optimized

**Problem**: Game lags
- **Solution**: Check Three.js performance settings and reduce polygon count if needed

---

## Scaling Considerations

### Database

- Free tier: 500MB database, 2GB bandwidth
- Upgrade to Pro if you exceed limits
- Consider indexing frequently queried columns

### Bandwidth

- Vercel Free: 100GB/month
- Upgrade if you get high traffic

### Performance

- Use Vercel Edge Functions for global distribution
- Enable ISR (Incremental Static Regeneration) for static pages
- Implement proper caching strategies

---

## Custom Domain

### Vercel

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as shown
4. Wait for SSL certificate (automatic)

### SSL Certificate

Vercel provides automatic SSL certificates. No configuration needed!

---

## Backup Strategy

### Database Backups

Supabase automatically backs up your database daily (Pro plan).

For additional safety:
```bash
# Export data via Supabase CLI
supabase db dump > backup.sql
```

### Code Backups

Your code is already backed up in Git. Just make sure to:
- Push regularly
- Use tags for releases
- Keep production branch protected

---

## Support

If you encounter issues:
- Check [Vercel Documentation](https://vercel.com/docs)
- Check [Supabase Documentation](https://supabase.com/docs)
- Open an issue on GitHub

---

**Congratulations!** 🎉 Your game is now live and ready to play!

Share your deployment URL and let others enjoy LiWu Run!

