# Submission Steps — Task 33

## 1. Push Codebase to GitHub
1. Create a new repository on GitHub (e.g., `todo-list-fullstack`).
2. Open a terminal in `NisheshChauhan_Task(33)/`:
   ```bash
   git init
   git add .
   git commit -m "Task 33: Full-stack To-Do List with Express, MongoDB, and React"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

## 2. Host Backend on Render
1. Go to [Render](https://render.com) and sign in with GitHub.
2. Click **New +** → **Web Service** and select your repository.
3. Configure the service:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add **Environment Variables**:
   - `PORT`: `8081`
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `CLIENT_URL`: Your Netlify frontend URL (update after deploying frontend)
5. Deploy and copy your Render backend URL (e.g., `https://todo-backend.onrender.com`).

## 3. Host Frontend on Netlify
1. Go to [Netlify](https://netlify.com) and sign in with GitHub.
2. Click **Add new site** → **Import an existing project** and select your repository.
3. Configure build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
4. Add **Environment Variables**:
   - `VITE_API_URL`: Your Render backend URL (e.g., `https://todo-backend.onrender.com`)
5. Deploy and copy your Netlify URL, then update `CLIENT_URL` on Render and redeploy if needed.

## 4. Verify & Submit
- Test all endpoints in Postman against the Render URL.
- Open the Netlify URL and verify adding, editing, toggling, reordering, searching, and deleting tasks.
- Submit the GitHub repository link, Render backend URL, and Netlify frontend URL.
