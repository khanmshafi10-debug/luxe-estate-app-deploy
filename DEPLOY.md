# 🚀 Deploy Luxe Estate (Free, Always-On)

Stack: **MongoDB Atlas** (database) + **Render** (backend) + **Vercel** (frontend).
All three have free tiers. Total cost: **$0**.

> Tip: pick your names first so the URLs are predictable and you only enter env vars once.
> - Render service name → `https://<that-name>.onrender.com`
> - Vercel project name → `https://<that-name>.vercel.app`

---

## STEP 0 — Put the code on GitHub

The repo is already committed locally (folder: `react-app`). Now push it:

1. Go to https://github.com/new → create a repo named e.g. **luxe-estate** (Public or Private). Don't add a README.
2. Copy the commands GitHub shows under **"…or push an existing repository"**, or run these in the `react-app` folder:

```bash
git remote add origin https://github.com/YOUR_USERNAME/luxe-estate.git
git branch -M main
git push -u origin main
```

(If it asks you to sign in, use your GitHub account / a Personal Access Token.)

---

## STEP 1 — Database: MongoDB Atlas (free)

1. Sign up at https://www.mongodb.com/cloud/atlas/register
2. Create a **free M0 cluster** (any cloud/region).
3. **Database Access** → Add New Database User → username + password (save these).
4. **Network Access** → Add IP Address → **Allow Access from Anywhere** (`0.0.0.0/0`). *(Render's IP changes, so this is required.)*
5. **Connect → Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Replace `USER`/`PASSWORD`, and add the database name `luxe-estate` before the `?`:
   ```
   mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/luxe-estate?retryWrites=true&w=majority
   ```
   ➡️ This is your **MONGODB_URI**.

---

## STEP 2 — Backend: Render (free)

1. Sign up at https://render.com (sign in with GitHub).
2. **New → Web Service** → connect your **luxe-estate** repo.
3. Settings:
   - **Name:** `luxe-estate-api`  → your backend URL becomes `https://luxe-estate-api.onrender.com`
   - **Root Directory:** *(leave blank)*
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** Free
4. **Environment → Add** these variables (use YOUR values):

   | Key | Value |
   |-----|-------|
   | `MONGODB_URI` | *(from Step 1)* |
   | `JWT_SECRET` | any long random text |
   | `JWT_EXPIRES_IN` | `7d` |
   | `ADMIN_PASSWORD` | `uhsweb10` |
   | `SMTP_USER` | `luxeestateverified@gmail.com` |
   | `SMTP_PASS` | *(your Gmail App Password)* |
   | `MAIL_FROM_NAME` | `Luxe Estate` |
   | `ADMIN_EMAIL` | `luxeestateverified@gmail.com` |
   | `PUBLIC_BACKEND_URL` | `https://luxe-estate-api.onrender.com` |
   | `SITE_URL` | `https://luxe-estate.vercel.app` *(your Vercel URL — Step 3)* |
   | `CLIENT_ORIGIN` | `https://luxe-estate.vercel.app` *(your Vercel URL — Step 3)* |

5. **Create Web Service.** Wait for it to go live. Test: open `https://luxe-estate-api.onrender.com/api/health` → should show `{"status":"online",...}`.
   *(On first boot it auto-seeds the 12 properties.)*

---

## STEP 3 — Frontend: Vercel (free)

1. Sign up at https://vercel.com (sign in with GitHub).
2. **Add New → Project** → import your **luxe-estate** repo.
3. Vercel auto-detects **Next.js** — leave build settings default. **Root Directory:** *(leave blank)*.
4. **Environment Variables → Add:**

   | Key | Value |
   |-----|-------|
   | `BACKEND_URL` | `https://luxe-estate-api.onrender.com` |
   | `NEXT_PUBLIC_BACKEND_URL` | `https://luxe-estate-api.onrender.com` |

5. **Deploy.** When done you get a URL like `https://luxe-estate.vercel.app`.

The admin console now uses `NEXT_PUBLIC_BACKEND_URL` directly when it is set, so the login and dashboard calls do not depend only on rewrites.

---

## STEP 4 — Connect the two (important)

If your real Vercel URL differs from the guess in Step 2:
1. Go back to **Render → your service → Environment**.
2. Set `SITE_URL` and `CLIENT_ORIGIN` to your **actual** Vercel URL.
3. Save → Render redeploys automatically.

---

## ✅ STEP 5 — Test live

Open your Vercel URL and check:
- [ ] Pages load (Home, Properties, About, Contact)
- [ ] **Sign up** → welcome email arrives
- [ ] **Contact form** → you receive the enquiry email
- [ ] **/admin** → log in with `uhsweb10` → add/edit/delete a property
- [ ] Map shows on Contact page; favicon shows in the tab

---

## Notes / gotchas

- **First load is slow:** Render's free backend "sleeps" after 15 min idle; the next request wakes it (~50 sec). After that it's fast. (Upgrade Render to remove this.)
- **Uploaded images are temporary:** files uploaded via the admin **⬆ Upload** button live on Render's disk and are wiped on each redeploy. For permanent uploads, add a free Cloudinary account later (ask me). Meanwhile, the **"paste image URL"** field in the property editor always works permanently.
- **Updating the site:** push to GitHub (`git add -A && git commit -m "update" && git push`) → Render and Vercel auto-redeploy.
- **Secrets:** never commit real passwords. They live only in the Render/Vercel dashboards and your local `.env.local` (gitignored).
