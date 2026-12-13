# Portfolio

A simple static technical portfolio. Plain HTML, CSS and JavaScript, with no build step.

## Structure

```
Portfolio/
├── index.html                 # Home: About, Skills, Certifications, Projects, Blog, Contact
├── blog/
│   ├── index.html             # List of all blog posts
│   └── posts/
│       └── hello-world.html   # Template post (copy it for new posts)
└── assets/
    ├── css/style.css          # All styles (theme colors are in :root)
    ├── js/main.js             # Mobile nav, footer year, optional GitHub repo loader
    ├── images/profile.svg     # Placeholder avatar (replace with your photo)
    └── certificates/          # Put certificate PDFs or images here
```

## Customize

1. Replace every `Your Name`, `your-username` and `you@example.com` placeholder.
2. Replace `assets/images/profile.svg` with your photo and update the `<img>` in `index.html`.
3. Add your resume as `assets/resume.pdf`.
4. **Projects:** edit the cards in `index.html` and point each one at its GitHub repo.
   To also list your latest public repos automatically, set `GITHUB_USERNAME` in `assets/js/main.js`.
5. **Blog:** copy `blog/posts/hello-world.html`, write the post, then add a card for it in `blog/index.html`.

## Run locally

Open `index.html` in a browser, or start a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Push this folder to a GitHub repo named `<username>.github.io`, or enable GitHub Pages on any repo.
