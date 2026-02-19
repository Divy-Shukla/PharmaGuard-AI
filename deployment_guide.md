# Deployment Guide for PharmaGuard AI

Since PharmaGuard AI is a full-stack application (Node.js Backend + HTML/JS Frontend), effective deployment requires a service that can run a Node.js server. **Render.com** is a great free option for hackathons.

## Option 1: Deploy to Render (Recommended for full-stack)

This method deploys both your backend and frontend together.

### 1. Preparation
1.  Create a **GitHub functionality** (if you haven't already) and push your code.
    - Initialize git in the root `PharmaGuardAI` folder:
      ```bash
      git init
      git add .
      git commit -m "Initial commit"
      ```
    - Create a new repo on GitHub and push.

2.  **Root Directory Structure**: Ensure your repository root has the `server` and `client` folders.
    - *Tip*: You might need to move `package.json` to the root or configure the "Root Directory" setting in Render.
    - **Easiest approach**: Move everything from `PharmaGuardAI/server/*` to the root, and keep `client` as a folder inside.
    - **Current Structure**:
      ```
      /PharmaGuardAI
         /server (has package.json)
         /client
      ```

### 2. Deploy on Render
1.  Sign up at [render.com](https://render.com).
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub repository.
4.  Configure the settings:
    - **Root Directory**: `PharmaGuardAI/server` (Important! This tells Render where your app lives).
    - **Build Command**: `npm install`
    - **Start Command**: `node index.js`
    - **Environment Variables**:
        - Key: `OPENAI_API_KEY`
        - Value: `sk-proj-...` (Your actual key)
    - **Plan**: Free

5.  Click **Create Web Service**.
6.  Once live, Render will give you a URL (e.g., `https://pharmaguard-ai.onrender.com`).

### 3. Verify
- Open the URL.
- The backend serves the `client/index.html` automatically because of our code in `server/index.js`:
  ```javascript
  app.use(express.static(path.join(__dirname, '../client')));
  ```
- *Note*: If you set Root Directory to `server`, `../client` might need adjustment depending on how Render clones it.
- **Safer Path Adjustment**:
    If deploying with Root Directory `server`, ensure `../client` is accessible.
    **Better Strategy for Render**:
    1. Move `package.json`, `index.js`, `.env` etc. from `server/` to the **root** of your repo.
    2. Move `client/` folder to the **root** as well.
    3. Update `index.js` to point to `./client` instead of `../client`.
    4. Deploy with Root Directory set to `.` (default).

## Option 2: Railway.app (Alternative)

1.  Sign up at Railway.app.
2.  Start a New Project -> Deploy from GitHub repo.
3.  Railway automatically detects Node.js.
4.  Add `OPENAI_API_KEY` in the Variables tab.
5.  Railway will build and deploy.

## Option 3: Vercel (Frontend Only - NOT RECOMMENDED)

If you only deploy the `client` folder to Vercel/Netlify:
- The **Frontend** will work visually.
- The **Analysis** (VCF upload) will **FAIL** because there is no backend running to process the file or call OpenAI.
- *Only use this if you mock the backend entirely in JavaScript.*
