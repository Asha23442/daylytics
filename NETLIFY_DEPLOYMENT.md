# Netlify Deployment Guide

## Quick Deploy Steps

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Build your project locally** (optional, but recommended):
   ```bash
   npm run build
   ```

2. **Go to Netlify**:
   - Visit [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub

3. **Deploy**:
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Configure build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

4. **Your site is live!** 🎉

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   # Build first
   npm run build
   
   # Deploy
   netlify deploy --prod
   ```

## Configuration Files

The project includes:
- `netlify.toml` - Netlify configuration (build settings and redirects)
- `public/_redirects` - SPA routing redirects

These files ensure:
- ✅ Correct build directory (`dist`)
- ✅ SPA routing works correctly (all routes redirect to index.html)
- ✅ No blank page issues

## Important Notes

### Base Path
- The `vite.config.js` is set to `base: '/'` which is correct for Netlify
- Netlify serves from root, so no subdirectory path needed

### Environment Variables
If you need environment variables:
1. Go to Netlify Dashboard → Site Settings → Environment Variables
2. Add your variables
3. They'll be available as `import.meta.env.VITE_YOUR_VAR`

### Custom Domain
1. Go to Site Settings → Domain Management
2. Add your custom domain
3. Follow DNS configuration instructions

## Troubleshooting

### Blank Page Issue
- ✅ Check browser console (F12) for errors
- ✅ Verify `netlify.toml` exists and has correct settings
- ✅ Ensure `public/_redirects` file exists
- ✅ Check that build completed successfully

### Build Fails
- Check Node.js version (Netlify uses Node 18 by default)
- Add `.nvmrc` file with your Node version if needed:
  ```
  18
  ```

### Assets Not Loading
- Verify `vite.config.js` has `base: '/'`
- Check that all assets are in the `public` folder
- Clear browser cache

## Continuous Deployment

Once connected to GitHub:
- Every push to your main branch automatically triggers a new deployment
- Netlify will build and deploy automatically
- You'll get a preview URL for pull requests

## Need Help?

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Community](https://answers.netlify.com/)

