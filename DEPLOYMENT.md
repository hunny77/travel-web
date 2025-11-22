# Deployment Guide - Travel Website React App

This guide provides step-by-step instructions for deploying the Travel Website React application to Netlify or Surge.

---

## Prerequisites

Before deploying, ensure you have:
- ✅ Project built successfully (`npm run build`)
- ✅ Node.js and npm installed
- ✅ Git installed (optional but recommended)

---

## Option 1: Deploy to Netlify (Recommended)

### Method A: Netlify CLI (Command Line)

1. **Install Netlify CLI globally:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build your project:**
   ```bash
   npm run build
   ```
   This creates an optimized production build in the `build` folder.

3. **Login to Netlify:**
   ```bash
   netlify login
   ```
   This will open your browser for authentication.

4. **Initialize Netlify (if first time):**
   ```bash
   netlify init
   ```
   Follow the prompts to configure your site.

5. **Deploy to production:**
   ```bash
   netlify deploy --prod --dir=build
   ```

6. **Your site URL will be displayed after successful deployment!**

### Method B: Netlify Dashboard (Drag & Drop)

1. **Build your project:**
   ```bash
   npm run build
   ```

2. **Go to [app.netlify.com](https://app.netlify.com)**

3. **Sign up/Login** to your Netlify account

4. **Drag and drop** the `build` folder onto the Netlify dashboard

5. **Your site will be live immediately!**

### Method C: Git Integration (Automatic Deployments)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Go to [app.netlify.com](https://app.netlify.com)**

3. **Click "New site from Git"**

4. **Connect your repository**

5. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `build`

6. **Click "Deploy site"**

7. **Every push to main branch will auto-deploy!**

---

## Option 2: Deploy to Surge

### Step-by-Step Instructions

1. **Build your project:**
   ```bash
   npm run build
   ```

2. **Install Surge CLI globally:**
   ```bash
   npm install -g surge
   ```

3. **Navigate to build directory:**
   ```bash
   cd build
   ```

4. **Deploy using Surge:**
   ```bash
   surge
   ```

5. **Follow the prompts:**
   ```
   email: your-email@example.com
   password: (enter your password or create account)
   domain: your-site-name.surge.sh
   ```

6. **Your site will be live at: `http://your-site-name.surge.sh`**

### Surge Commands

- **Deploy:** `surge`
- **Update deployment:** `surge` (in the build directory)
- **List deployments:** `surge list`
- **Delete deployment:** `surge teardown your-site-name.surge.sh`

---

## Important Notes

### For React Router

If you're using React Router (which this project does), you need to handle client-side routing:

**Netlify:**
- Create a file `public/_redirects` with:
  ```
  /*    /index.html   200
  ```
- Or add to `netlify.toml`:
  ```toml
  [[redirects]]
    from = "/*"
    to = "/index.html"
    status = 200
  ```

**Surge:**
- Create a file `build/200.html` with the same content as `build/index.html`
- Or use `surge --single` flag

### Build Configuration

Ensure your `package.json` has the build script:
```json
{
  "scripts": {
    "build": "react-scripts build"
  }
}
```

---

## Post-Deployment Checklist

After deployment, verify:

- ✅ All pages load correctly
- ✅ Navigation works on all pages
- ✅ Images load properly
- ✅ Forms work correctly
- ✅ Responsive design works on mobile
- ✅ No console errors
- ✅ Fast loading times

---

## Troubleshooting

### Issue: 404 errors on page refresh

**Solution:** Add redirect rules (see "For React Router" section above)

### Issue: Images not loading

**Solution:** Ensure image paths use `/img/` (absolute paths) not `./img/` (relative paths)

### Issue: Build fails

**Solution:** 
1. Clear node_modules: `rm -rf node_modules`
2. Clear cache: `npm cache clean --force`
3. Reinstall: `npm install`
4. Try build again: `npm run build`

### Issue: CSS not loading

**Solution:** Check that `style.css` is imported in `App.js` or main entry file

---

## Environment Variables (Optional)

If you need environment variables:

1. Create `.env` file in root:
   ```
   REACT_APP_API_URL=https://api.example.com
   ```

2. Access in code:
   ```javascript
   const apiUrl = process.env.REACT_APP_API_URL;
   ```

3. Rebuild: `npm run build`

---

## Continuous Deployment

For automatic deployments:

1. **Netlify:** Connect to Git repository (auto-deploys on push)
2. **Surge:** Use CI/CD tools like GitHub Actions

### Example GitHub Actions for Surge:

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Surge

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm install -g surge
      - run: surge ./build ${{ secrets.SURGE_DOMAIN }} --token ${{ secrets.SURGE_TOKEN }}
```

---

## Deployment URLs

After successful deployment, your site will be available at:

**Netlify:** `https://your-site-name.netlify.app`  
**Surge:** `http://your-site-name.surge.sh`

---

**Ready to Deploy!** 🚀

Follow any of the methods above and your Travel Website React app will be live in minutes!

