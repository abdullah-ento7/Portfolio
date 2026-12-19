# Abdullah — Agriculture & Entomology Portfolio

A responsive, single-page portfolio built with semantic HTML, CSS and vanilla JavaScript. The page retains the interactive 3D farm and Farm Lab, and includes research interests, verified experience, project case studies, education, skills, a photo gallery, publications, references and contact details.

## Run locally

Open `index.html` in a browser. For local server behavior, run a static HTTP server from the project directory, for example:

```sh
npx serve .
```

No build step is required. Three.js and Chart.js are loaded from CDNs; Google Fonts are optional and fall back to system fonts if unavailable.

## Personalize the portfolio

- **Profile photo:** Replace `assets/profile-placeholder.svg` with a portrait, or update the image paths in the hero and About section of `index.html`. Keep meaningful alt text.
- **Projects, experience, education, skills and collection:** Edit the `D` data object and `SP` specimen list in `script.js`. Use verified details and results only. Project category filters use each project's category value.
- **Project cover art:** Replace the four `assets/project-*.svg` files or update the cover filenames in `D.proj`.
- **Gallery:** Put your own images in `assets/`, then set the first value in each `GAL` entry in `script.js` to its filename (for example `gallery-1.jpg`). Keep the existing captions accurate or edit them to match your image. Until a path is set, the page displays a labeled photo placeholder and does not request a missing file.
- **Research chart:** The chart is explicitly illustrative. Replace its labels and dataset in `script.js` with verified data before presenting it as research.
- **References:** Replace the clearly marked testimonial placeholders only with quotes and names approved by the people quoted.
- **Contact form:** Create a form at [Formspree](https://formspree.io/), then replace `YOUR_FORM_ID` in the form action in `index.html`. Until configured, the form explains that it is not connected and provides the email alternative.
- **CV:** “Download CV” opens the browser print dialog; choose “Save as PDF.” The “Text-only CV” control enables a print-friendly layout.

## Colors and theme

The light theme palette is defined near the end of `style.css` in `:root`:

| Variable | Color | Use |
| --- | --- | --- |
| `--forest` | `#1B4332` | Primary / deep sections |
| `--leaf` | `#40916C` | Secondary / highlights |
| `--mint` | `#D8F3DC` | Light green surfaces |
| `--amber` | `#F4A300` | Calls to action |
| `--soil` | `#5C4033` | Warm accent |
| `--cream` | `#FAFAF5` | Page background |
| `--charcoal` | `#1F2933` | Main text |

Use the sun/moon control in the navigation to switch themes. The selected theme is saved in local storage.

## Deploy

The site is static and can be deployed as-is:

- **GitHub Pages:** In repository settings, enable Pages for the branch and folder containing `index.html`.
- **Netlify:** Import the repository or drag the project folder into Netlify Drop. No build command is needed; publish the project root.

Before deploying, check the project details, links, personal image, gallery, Formspree endpoint, and all labeled demo or reference placeholders.
