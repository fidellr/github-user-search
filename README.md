# 🔍 GitHub User Search App

A simple React + TypeScript application that integrates with the [GitHub API](https://docs.github.com/en/rest)  
to allow users to **search GitHub usernames** and view their **repositories**.

---
#### Demo: https://fidellr.github.io/github-user-search

## ✨ Features

- 🔎 Search up to **5 GitHub users** by username.
- 📦 Display all repositories for a selected user.
- 🧩 Responsive layout with Tailwind CSS.
- ⚡ Built with Vite for lightning-fast builds.
- 🌐 Deployed to GitHub Pages.

---

## 📦 Installation & Setup

### 1. Clone the repo

```bash
git clone https://github.com/fidellr/github-user-search.git
cd github-user-search
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

App will be available at **[http://localhost:5173](http://localhost:5173)**

---

## 🚀 Deployment (GitHub Pages)

This app is configured to deploy directly to **GitHub Pages**.

### Steps:

1. Make sure your `vite.config.ts` has:

   ```ts
   export default defineConfig({
     base: "/<repo-name>/",
   });
   ```

2. Add the following to your `package.json`:

   ```json
   "homepage": "https://<your-username>.github.io/<repo-name>/",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy:

   ```bash
   npm run deploy
   ```

4. In GitHub → **Settings → Pages**,
   set **Branch** = `gh-pages` and **Folder** = `/ (root)`.

Your app will be live at:
👉 `https://<your-username>.github.io/<repo-name>/`

---