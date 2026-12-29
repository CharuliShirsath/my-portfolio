# Charuli Shirsath — Portfolio

Personal portfolio website. Plain HTML, CSS and JavaScript, with no build step.

## Files
- `index.html`: page content
- `styles.css`: styling (dark/light theme)
- `script.js`: boot screen, code rain, self-typing IDE, AI demo, interactive terminal, theme toggle, animations
- `resume.pdf`: downloadable resume

## Run locally
Double-click `index.html` to open it in a browser.

## Deploy free on GitHub Pages
1. Create a **public** repo on GitHub named exactly `CharuliShirsath.github.io`.
2. From this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/CharuliShirsath/CharuliShirsath.github.io.git
   git push -u origin main
   ```
3. On GitHub, open the repo, then **Settings → Pages → Source: Deploy from branch → `main` / root → Save**.
4. After a minute or two the site is live at **https://charulishirsath.github.io**.

To update the site, edit the files, then `git add . && git commit -m "update" && git push`.
