Deployment notes:

- Connect GitHub repository:
	1. If this workspace isn't pushed, create a repo on GitHub (or use your existing one): `https://github.com/Anivesh44/Santosh_Garments.git`.
	2. From this project root run (if you want me to push, tell me and I'll attempt):

```powershell
git init
git add .
git commit -m "Initial commit - Santosh Garments"
git branch -M main
git remote add origin https://github.com/Anivesh44/Santosh_Garments.git
git push -u origin main
```

- Backend (Render):
	1. Go to Render dashboard and "New" → "Web Service" → Connect to GitHub and choose the `Anivesh44/Santosh_Garments` repo.
	2. Select branch `main` and set the Root to the repository root (the `render.yaml` in this repo will configure the `backend` service automatically).
	3. Add the following environment variables in Render's service settings:
		 - `MONGO_URI` = your MongoDB Atlas connection string
		 - `JWT_SECRET` = a long random secret
		 - `ADMIN_EMAIL` and `ADMIN_PASSWORD` = admin login credentials
		 - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
	4. Deploy — Render will run `cd backend && npm install` then `cd backend && npm start`.

- Frontend (Vercel):
	1. Go to Vercel and "Import Project" → Connect GitHub and choose `Anivesh44/Santosh_Garments`.
	2. In the import settings set the "Root Directory" to `/frontend`.
	3. Add an environment variable for production builds:
		 - `VITE_API_URL` = `https://<your-backend-url>` (the backend URL from Render)
	4. Vercel will run `npm install` and `npm run build` inside `/frontend`.

Notes and tips:
- The repository includes `render.yaml` to help Render auto-configure the backend service.
- Do NOT commit secrets to the repo. Set them in Render/Vercel dashboards.
- If you want me to push this workspace to your GitHub repo, confirm and I will run the git commands (you may be prompted to authenticate in your terminal).

Required environment variables summary:
- Backend: `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- Frontend: `VITE_API_URL`
