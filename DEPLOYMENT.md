# 🚀 Deployment Guide

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Deployment Options

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or use the Vercel dashboard:
1. Push code to GitHub
2. Import project on vercel.com
3. Deploy automatically

### 2. Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

Or drag and drop the `dist` folder to netlify.com

### 3. GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
{
  "homepage": "https://yourusername.github.io/recipe-sharing",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update vite.config.js:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/recipe-sharing/'
})
```

4. Deploy:
```bash
npm run deploy
```

### 4. Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
firebase deploy
```

### 5. Render

1. Push code to GitHub
2. Create new Static Site on render.com
3. Build command: `npm run build`
4. Publish directory: `dist`

## Environment Variables

For production, set these in your hosting platform:
- `VITE_APP_NAME`
- `VITE_API_URL` (when backend is ready)

## Performance Optimization

### Already Implemented
- ✅ Code splitting with React Router
- ✅ Lazy loading of routes
- ✅ Optimized images
- ✅ Minified CSS and JS
- ✅ Tree shaking

### Future Improvements
- [ ] Image optimization with CDN
- [ ] Service Worker for offline support
- [ ] Code splitting for large components
- [ ] Lazy loading images
- [ ] Caching strategies

## SEO Optimization

Add to `index.html`:

```html
<head>
  <meta name="description" content="Discover and share amazing recipes from around the world">
  <meta name="keywords" content="recipes, cooking, food, cuisine, Indian recipes">
  <meta property="og:title" content="RecipeHub - Share Your Culinary Creations">
  <meta property="og:description" content="Explore recipes from multiple cuisines">
  <meta property="og:image" content="/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
</head>
```

## Analytics

Add Google Analytics to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Backend Integration (Future)

When ready to add a backend:

1. Create API endpoints for:
   - User authentication (JWT)
   - Recipe CRUD operations
   - Ratings and reviews
   - Image uploads
   - Search and filtering

2. Replace localStorage with API calls in Context files

3. Add environment variables for API URL

4. Implement proper error handling

5. Add loading states

## Security Considerations

- ✅ Client-side validation implemented
- ⚠️ Add server-side validation when backend is ready
- ⚠️ Implement proper authentication (JWT/OAuth)
- ⚠️ Sanitize user inputs
- ⚠️ Add rate limiting
- ⚠️ Implement HTTPS
- ⚠️ Add CORS configuration

## Monitoring

Consider adding:
- Error tracking (Sentry)
- Performance monitoring (Lighthouse CI)
- User analytics (Google Analytics, Mixpanel)
- Uptime monitoring (UptimeRobot)

## Backup Strategy

Current data is in localStorage. For production:
1. Implement backend database
2. Regular database backups
3. User data export feature
4. Disaster recovery plan

---

Happy Deploying! 🚀
