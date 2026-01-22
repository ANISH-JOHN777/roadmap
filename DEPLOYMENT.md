# 🚀 Deployment Guide

This guide will help you deploy your premium roadmap website to various hosting platforms.

## 📋 Table of Contents
- [Vercel (Recommended)](#vercel-recommended)
- [Netlify](#netlify)
- [GitHub Pages](#github-pages)
- [Custom Server](#custom-server)

---

## 🌟 Vercel (Recommended)

Vercel is the easiest and fastest way to deploy Next.js applications.

### Method 1: Deploy via Vercel Dashboard

1. **Push your code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Premium roadmap website"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Visit [vercel.com](https://vercel.com)**
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Done!** Your site will be live at `https://your-project.vercel.app`

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Environment Variables (if needed)
```bash
# Add environment variables in Vercel dashboard
# Settings > Environment Variables
```

---

## 🎯 Netlify

### Deploy via Netlify Dashboard

1. **Build your project**
```bash
npm run build
```

2. **Create `netlify.toml` in root**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

3. **Deploy**
   - Visit [netlify.com](https://netlify.com)
   - Drag and drop your `.next` folder
   - Or connect your GitHub repository

### Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

---

## 📦 GitHub Pages

**Note:** GitHub Pages doesn't support Next.js server-side features. You'll need to export as static HTML.

1. **Update `next.config.ts`**
```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/roadmap', // Replace with your repo name
};

export default nextConfig;
```

2. **Build and export**
```bash
npm run build
```

3. **Deploy**
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d out"

# Deploy
npm run deploy
```

4. **Configure GitHub Pages**
   - Go to repository Settings > Pages
   - Source: Deploy from branch `gh-pages`
   - Save

Your site will be live at `https://yourusername.github.io/roadmap`

---

## 🖥️ Custom Server (VPS/Cloud)

### Prerequisites
- Node.js 18+ installed on server
- PM2 for process management
- Nginx for reverse proxy

### 1. Build the Application

```bash
npm run build
```

### 2. Install PM2

```bash
npm install -g pm2
```

### 3. Start the Application

```bash
# Start with PM2
pm2 start npm --name "roadmap" -- start

# Save PM2 configuration
pm2 save

# Set PM2 to start on boot
pm2 startup
```

### 4. Configure Nginx

Create `/etc/nginx/sites-available/roadmap`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/roadmap /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔧 Build Optimization

### Reduce Bundle Size

1. **Analyze bundle**
```bash
npm install @next/bundle-analyzer

# Add to next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)

# Run analysis
ANALYZE=true npm run build
```

2. **Enable compression**
```typescript
// next.config.ts
const nextConfig = {
  compress: true,
  swcMinify: true,
};
```

### Performance Tips

- ✅ Use `next/image` for optimized images
- ✅ Enable compression in production
- ✅ Implement code splitting
- ✅ Use dynamic imports for heavy components
- ✅ Enable caching headers

---

## 🌍 Custom Domain

### Vercel
1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Site Settings > Domain Management
2. Add custom domain
3. Update DNS records

### DNS Configuration Example
```
Type: A
Name: @
Value: [Your hosting IP]

Type: CNAME
Name: www
Value: your-site.vercel.app
```

---

## 📊 Analytics (Optional)

### Google Analytics

1. **Install package**
```bash
npm install @next/third-parties
```

2. **Add to layout.tsx**
```typescript
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

### Vercel Analytics

```bash
npm install @vercel/analytics
```

```typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

---

## ✅ Pre-Deployment Checklist

- [ ] Update metadata in `app/layout.tsx`
- [ ] Test on multiple devices
- [ ] Verify all animations work smoothly
- [ ] Check console for errors
- [ ] Optimize images
- [ ] Test build locally (`npm run build && npm start`)
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure analytics
- [ ] Set up custom domain
- [ ] Enable HTTPS

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Animations Not Working
- Check if Framer Motion is installed
- Verify browser supports CSS animations
- Check console for JavaScript errors

### Slow Performance
- Enable production mode
- Optimize images
- Reduce animation complexity
- Enable caching

---

## 📞 Support

If you encounter issues:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Framer Motion docs](https://www.framer.com/motion/)
3. Check deployment platform documentation

---

**Happy Deploying! 🚀**

*Built with 🔥 by Anish John*
