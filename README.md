# Md Shamsudduha Research Portfolio

This is a responsive, accessible research portfolio built with plain HTML, CSS and JavaScript. It does not need a build command or a framework.

The opening hero fills one laptop screen. Its carousel uses the available height while preserving image proportions, and the portrait, academic timeline and research-focus cards remain visible without scrolling.

## Files

- `index.html`: website content and metadata
- `training.html`: dedicated page for training and certificate links
- `style.css`: layout, colors, responsive design and dark theme
- `script.js`: side navigation, research slider, theme switcher and active navigation state
- `cv.pdf`: downloadable CV
- `og.png`: social preview image for LinkedIn and other platforms
- `slide-drosophila.jpg`, `slide-dna.jpg`, `slide-neurogenetics.jpg` and `slide-neuroscience.jpg`: coordinated and web-optimized graphical artwork used by the carousel
- `profile.jpg`: supplied professional portrait, displayed with a circular crop

## Publish to the current GitHub Pages repository

The CV identifies the current portfolio address as:

`https://dohabd.github.io/shamsudduha.github.io/`

1. Sign in to GitHub and open the `shamsudduha.github.io` repository under `DohaBD`.
2. Back up the current files by downloading the repository or creating a new branch.
3. Replace the old `index.html`, `style.css`, `script.js` and `cv.pdf` with the files in this folder.
4. Add `training.html`, `og.png`, `profile.jpg` and all four `slide-*.jpg` images to the same root folder.
6. Commit the changes to the `main` branch.
7. Open **Settings > Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select `main` and `/ (root)`, then click **Save**.
10. Open `https://dohabd.github.io/shamsudduha.github.io/` after GitHub finishes deployment.

## Publish as a project site

If the repository has another name, such as `research-portfolio`, GitHub will use a URL like `https://dohabd.github.io/research-portfolio/`.

Before publishing, change these three URLs in the `<head>` of `index.html`:

```html
<meta property="og:url" content="https://dohabd.github.io/research-portfolio/">
<meta property="og:image" content="https://dohabd.github.io/research-portfolio/og.png">
<meta name="twitter:image" content="https://dohabd.github.io/research-portfolio/og.png">
```

Then complete the same GitHub Pages steps above.

## Update the website later

- Replace `cv.pdf` whenever the CV changes. Keep the same filename so every CV button continues to work.
- Edit publication entries inside the `publication-list` in `index.html`.
- Edit current projects inside the `project-grid` in `index.html`.
- Keep the four selected courses in the training section of `index.html`. Add further certificates as new `certificate-card` articles in `training.html`.
- Change colors at the top of `style.css` under `:root`.
- Update the structured profile inside the `application/ld+json` block if your affiliation or links change.

## Optional real research images

No research images are required now because four coordinated slider images are included. If you later want the slider to use your real work, prepare four horizontal images around `1600 × 900` pixels:

- A clear <i>Drosophila</i> culture or experimental image
- A gel, PCR or molecular diagnostic image without sensitive sample information
- A sequencing or genome-analysis screenshot without private data
- A microscopy, lab or conference research photograph

Send those four images for a future update. Do not upload copyrighted figures taken from published papers unless you have permission.

## Test before publishing

Open `index.html` in a browser and check:

- Every DOI and profile link
- The CV buttons
- Mobile navigation at a narrow window width
- Light and dark themes
- Spelling in paper titles and author information

After publishing, use a private browser window to confirm the live page and downloaded CV.
