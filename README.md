# MathLens AI

AI-powered math problem solver with step-by-step visual explanations.

## Deployment to Vercel

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/azziri75-debug/FORJH.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard).
   - Click **"Add New"** -> **"Project"**.
   - Import the `FORJH` repository.

3. **Environment Variables**:
   - During the Vercel setup, go to the **Environment Variables** section.
   - Add `GEMINI_API_KEY` with your Google AI Studio API Key.
   - (Optional) Add `VITE_APP_URL` if needed for specific features.

4. **Deploy**:
   - Click **"Deploy"**. Vercel will automatically build and host your app with HTTPS (required for camera access).
