# Ediga Sai Bhargav — Portfolio

Personal portfolio built with **HTML**, **CSS**, and **JavaScript** only. No build step required.

## Project structure

```
├── index.html          # Main page
├── css/styles.css      # All styles (dark/light theme)
├── js/
│   ├── data.js         # Edit content here
│   └── main.js         # Theme, nav, dynamic sections
├── images/
│   ├── profile.png
│   └── projects/       # Project posters
├── resume/
│   └── Ediga_Sai_Bhargav_Resume.pdf
├── certificates/       # PDF/JPEG files (optional; remove when not needed)
├── favicon.svg
├── robots.txt
└── sitemap.xml
```

## Run locally

Open `index.html` in your browser, or use a simple local server:

```bash
npx serve .
```

Then visit http://localhost:3000

## Edit content

Update [`js/data.js`](js/data.js) to change your bio, projects, skills, links (GitHub, LinkedIn, Instagram, Vercel), and more.

**Certificates:** Drop PDF/image files in [`certificates/`](certificates/) and list them in `certificates` inside `data.js`. When you remove the folder, clear that array too.

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repo on [vercel.com](https://vercel.com).
3. **Framework Preset:** Other (static)
4. **Output:** root directory (no build command)

## Deploy to GitHub Pages

1. Repo **Settings → Pages → Build and deployment → GitHub Actions**.
2. Push to `main` or `master`.
3. Site URL: `https://<username>.github.io/<repo-name>/`

The workflow deploys the project root as-is (no npm build).

## Links

- [GitHub](https://github.com/SAIBHARGAV-07)
- [LinkedIn](https://www.linkedin.com/in/sai-bhargav-ediga-767a3833b/)
- [Instagram](https://www.instagram.com/mr__dark__op/)
- [Vercel projects](https://vercel.com/saibhargav-07s-projects)
