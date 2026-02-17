# 🚀 Smart Learn AI - Frontend Deployment Guide

## 📋 Prerequisites

✅ Backend deployed at: `https://smartlearnai-backend.onrender.com`
✅ Frontend code ready to deploy
✅ Environment variables configured

---

## 🎯 Quick Deploy to Vercel (Recommended - 3 minutes)

### Option 1: Deploy via Vercel Dashboard

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Click "Sign Up" or "Login"
   - Choose "Continue with GitHub"

2. **Import Repository**
   - Click "Add New..." → "Project"
   - Find and select: `smartlearn_ai`
   - Click "Import"

3. **Configure Project**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

4. **Add Environment Variable**
   - Click "Environment Variables"
   - Add:
     ```
     Name: VITE_API_BASE
     Value: https://smartlearnai-backend.onrender.com/api
     ```

5. **Deploy!**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site will be live at: `https://smartlearn-ai.vercel.app`

---

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend directory
cd /home/sama/PROJECT....1/client

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Setup and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? smartlearn-ai
# - Directory? ./
# - Override settings? No

# Production deployment
vercel --prod
```

---

## 🎨 Deploy to Netlify (Alternative)

### Via Netlify Dashboard

1. **Go to Netlify**
   - Visit: https://netlify.com
   - Sign up/login with GitHub

2. **Import Repository**
   - Click "Add new site" → "Import an existing project"
   - Select "GitHub"
   - Choose: `smartlearn_ai`

3. **Configure Build Settings**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **Add Environment Variables**
   - Go to "Site settings" → "Environment variables"
   - Add:
     ```
     VITE_API_BASE = https://smartlearnai-backend.onrender.com/api
     ```

5. **Deploy!**
   - Click "Deploy site"
   - Your site: `https://smartlearn-ai.netlify.app`

---

## ⚙️ Environment Variables

### Production (.env.production - already configured)
```env
VITE_API_BASE=https://smartlearnai-backend.onrender.com/api
```

### Development (.env.development - already configured)
```env
VITE_API_BASE=http://localhost:7777/api
```

### For Deployment Platform
Add this environment variable in Vercel/Netlify dashboard:
```
VITE_API_BASE=https://smartlearnai-backend.onrender.com/api
```

---

## 🧪 Test Before Deployment

```bash
# Test production build locally
cd /home/sama/PROJECT....1/client

# Build
npm run build

# Preview production build
npm run preview

# Should open at http://localhost:4173
```

---

## 📊 Build Configuration

### vite.config.js (already configured)
```javascript
export default defineConfig({
  plugins: [react()],
  server: { port: 8888 },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'axios']
        }
      }
    }
  }
})
```

---

## 🔧 Post-Deployment Steps

### 1. Update Backend CORS
After deploying frontend, update backend environment variable:

**On Render.com (Backend):**
- Go to your backend service
- Environment → Edit
- Update:
  ```
  FRONTEND_ORIGIN=https://your-frontend-url.vercel.app
  ```
- Save and redeploy

### 2. Test Live Site
```bash
# Test from your deployed frontend
# Open browser → Your frontend URL
# Try:
# 1. Enter YouTube URL
# 2. Generate content
# 3. Take quiz
# 4. Export PDF
```

---

## 🎯 Platform Comparison

| Feature | Vercel | Netlify |
|---------|--------|---------|
| **Free Tier** | ✅ Unlimited | ✅ 100GB/month |
| **Auto Deploy** | ✅ Yes | ✅ Yes |
| **Custom Domain** | ✅ Free | ✅ Free |
| **SSL** | ✅ Auto | ✅ Auto |
| **Build Time** | ⚡ Fast | ⚡ Fast |
| **Ease of Use** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

**Recommendation:** Vercel (better for Vite/React projects)

---

## 🐛 Troubleshooting

### Build Fails
**Problem:** `npm run build` fails
**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Calls Fail
**Problem:** Frontend can't reach backend
**Solution:**
1. Check `VITE_API_BASE` environment variable
2. Verify backend is running: `https://smartlearnai-backend.onrender.com/api/videos/health`
3. Check browser console for CORS errors
4. Update backend `FRONTEND_ORIGIN` variable

### Environment Variables Not Working
**Problem:** Using localhost instead of deployed backend
**Solution:**
- Ensure `VITE_API_BASE` is set in deployment platform
- Redeploy after adding variable
- Check: View Source → Search for "localhost" (should not appear)

---

## 📱 Features After Deployment

✅ **Working Features:**
- YouTube transcript extraction
- AI-powered summaries (Groq)
- Key points extraction
- Interactive quizzes
- PDF/Text export
- History tracking
- Responsive design
- Premium UI/UX

---

## 🔗 Deployment URLs

**Backend (Deployed):**
```
https://smartlearnai-backend.onrender.com
```

**Frontend (After Deployment):**
```
Vercel: https://smartlearn-ai.vercel.app
Netlify: https://smartlearn-ai.netlify.app
```

---

## 📈 Performance Optimization

Already configured:
- ✅ Code splitting (vendor chunks)
- ✅ Tree shaking
- ✅ Minification
- ✅ Gzip compression (automatic on Vercel/Netlify)
- ✅ CDN distribution
- ✅ Lazy loading

---

## 🔄 Auto-Deployment

After initial setup:
1. Push to GitHub: `git push origin main`
2. Vercel/Netlify auto-detects changes
3. Automatic build and deployment
4. Live in 2-3 minutes

---

## 💡 Pro Tips

1. **Custom Domain:**
   - Add in platform settings
   - Update DNS records
   - SSL auto-configured

2. **Preview Deployments:**
   - Every PR gets preview URL
   - Test before merging

3. **Environment Variables:**
   - Different for production/preview
   - Can set per branch

4. **Analytics:**
   - Enable in Vercel/Netlify settings
   - Track usage and performance

---

## ✅ Deployment Checklist

- [x] Backend deployed and tested
- [x] Frontend environment variables configured
- [x] API endpoints updated
- [x] Build command tested locally
- [ ] Deploy to Vercel/Netlify
- [ ] Add environment variable on platform
- [ ] Test deployed site
- [ ] Update backend CORS
- [ ] Add custom domain (optional)

---

## 🆘 Need Help?

**Vercel Documentation:**
- https://vercel.com/docs

**Netlify Documentation:**
- https://docs.netlify.com

**Vite Documentation:**
- https://vitejs.dev/guide/

---

**Ready to deploy!** 🚀

Follow Option 1 (Vercel Dashboard) for the easiest deployment experience.
