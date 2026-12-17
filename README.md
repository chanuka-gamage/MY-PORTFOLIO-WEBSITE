# Chanuka Gamage – Neon Portfolio

Tech: HTML5 · CSS3 · JavaScript · Tailwind CSS (CDN) · GitHub for version control.

## Structure
- `index.html` – all tabs (Home, About, Skills, Projects, Education & Experience, Contact)
- `css/style.css` – neon theme, animations, effects, responsive rules
- `js/data.js` – ALL content (skills, tools, projects, education, certificates, social links)
- `js/main.js` – tabs, typing, counters, photo effects, scroll/drag, certificate modal, form, particles
- `images/profile.png` – **replace with your transparent-background PNG** (same name)
- `cv/Chanuka_Gamage_CV.pdf` – **replace with your real CV** (same name); wired to "Download CV"
- `assets/certificates/` – put certificate images here, then set `img: "assets/certificates/aws.jpg"` in `js/data.js`

## Run
Open `index.html` in a browser (internet needed for Tailwind/fonts/icons CDNs), or serve with `npx serve` / VS Code Live Server.

## Customise
- Social links: `socials` in `js/data.js`
- Projects: add objects to `projects` (appear in the horizontal slider automatically)
- Project/Live/GitHub links: `live` and `github` fields

## Behaviour
Single long page: Home → About → Skills → Projects → Education & Experience → Contact. The navbar smooth-scrolls to each section and highlights the one you are viewing. Responsive for phone, tablet, laptop and large screens.

## Publish on GitHub Pages
1. Create a new repository on GitHub (e.g. `portfolio`).
2. In this folder run:
```
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   (The included `.github/workflows/pages.yml` deploys automatically on every push to `main`.)
   Alternative: Source = "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Your site appears at `https://<your-username>.github.io/<repo>/` after about a minute.

All file paths are relative, so it works under a project sub-path. Keep file names/cases exactly as they are (GitHub is case-sensitive).
