# Abdullah [CONFIRM FULL NAME] — Agricultural Entomology Portfolio

A responsive single-page portfolio built with semantic HTML, CSS and vanilla JavaScript. It includes a research portfolio, publication details, career timeline, grouped certifications, in-memory dark-mode toggle, filterable projects, native detail dialogs, an accessible Chart.js sample chart and a Formspree-ready contact form.

## Run locally

Open `index.html` in a browser, or start a static server from the project directory:

```sh
npx serve .
```

There is no build step. Google Fonts, AOS, Lucide icons and Chart.js are loaded from CDNs. Content remains visible if AOS is unavailable; the sample chart includes a text fallback and data table.

## Personalize before publishing

- **Name, degree and location:** Confirm the full name and Multan location, then replace `[CONFIRM FULL NAME]`, `[CONFIRM]` and `[ADD FIELD]`.
- **Portrait:** Replace `assets/profile-placeholder.svg` with a personal photograph and update both image alt texts in `index.html`.
- **CV and recommendation letters:** Add the PDFs under `assets/` and replace the bracketed filenames in `index.html`.
- **Contact and social profiles:** Replace `[EMAIL]`, `[LINKEDIN_USERNAME]`, and the other profile URL placeholders with working destinations.
- **Projects and timeline:** Add the marked project tools/details and the Jugnoo Foods & Beverages internship description. The other experience and project facts are based on the supplied information.
- **Publication:** Add the co-author names. The paper link is the supplied publication URL.
- **Articles:** Add the newspaper name, publication date and original article URLs.
- **Certifications:** The 86 supplied credential records, award dates and available verification links are in `assets/portfolio-certifications.js`. Update those records when certificates change; only use real verification URLs.
- **Chart:** Values are explicitly sample data. Replace the labels and dataset in `initChart()` with real measurements and remove the sample-data note only after verification.
- **Contact form:** Create a form at [Formspree](https://formspree.io/) and replace `[FORMSPREE_ID]` in the form action.
- **Open Graph / social sharing:** Replace `[YOUR_SITE_URL]` with the deployed absolute site URL.

## Theme colors

Edit the CSS custom properties at the top of `style.css`. `:root` contains the light palette; `:root[data-theme="dark"]` contains the dark palette. The toggle keeps its state in memory only and does not use local storage.

## Deploy

This static site needs no build command:

- **GitHub Pages:** Enable Pages for the repository branch and folder containing `index.html`.
- **Netlify:** Import the repository or drag the project folder into Netlify Drop; publish the project root.

Review all bracketed placeholders, sample data, links, photo rights and form configuration before deployment.
