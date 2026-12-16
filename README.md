# Personal website — GitHub Pages

A small, dependency-free personal website. It uses plain HTML, CSS, and JavaScript, so there is no build step.

## Run locally

Open `index.html` in a browser, or run a tiny local server from this directory:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a new GitHub repository. For a user site, name it `YOUR-USERNAME.github.io`. For a project site, any repository name works.
2. Put all five files from this folder in the repository root:
   - `index.html`
   - `styles.css`
   - `content.js`
   - `script.js`
   - `README.md`
3. Push the files to the `main` branch.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for the Pages deployment to finish. GitHub will show the published URL in Settings → Pages.

No GitHub Actions workflow or package installation is required.

## Customize the site

### Edit your work

Open `content.js`. Each section contains a `works` array. Add, remove, or edit entries. A work item has:

- `id`: unique, URL-safe identifier within its section
- `title`: title shown in the index and article
- `date`: date or status shown in the index
- `type`: category shown on the article page
- `summary`: short description shown in the index
- `readingTime`: metadata below the article title
- `body`: article HTML

The sample medical research table demonstrates the article typography. Replace all sample content and illustrative values before publishing.

### Change the name

Edit the wordmark and page title in `index.html`.

### Change fonts

The interface uses **Inter**. Article text uses **Source Serif 4**. Both are loaded from Google Fonts. To self-host fonts, download the font files, place them in a `fonts/` directory, and define them with `@font-face` in `styles.css`.

### Change colors

Edit the CSS variables at the top of `styles.css`.

## Behavior

- Section navigation stays in the left rail.
- Selecting a section updates the center list without navigating away.
- Selecting a work opens a dedicated reading view.
- On desktop, the index is designed to fit the viewport without page scrolling; the article view scrolls independently.
- On smaller screens, the layout becomes a simple responsive stacked layout.
- Subtle transitions respect the user's reduced-motion setting.

## Notes

This is a static site: it does not include a CMS, comments, analytics, or a backend. For external links, add ordinary anchor tags to the relevant article body in `content.js`.
