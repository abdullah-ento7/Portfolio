# Abdullah — Agricultural Entomology Portfolio

A responsive, single-page portfolio built with semantic HTML, CSS and vanilla JavaScript. The site includes a dark-mode toggle, scroll-aware navigation, accessible project and article dialogs, a gallery lightbox, Chart.js sample visualization and a Formspree-ready contact form.

## Run locally

Open `index.html` in a browser, or start any static server from the project directory:

```sh
npx serve .
```

There is no build step. Google Fonts, AOS, Lucide icons and Chart.js are loaded from CDNs. Animations only activate after AOS loads, icons are decorative, and the sample chart includes a text fallback and data table so the page remains usable if a CDN is unavailable.

## Personalize before publishing

- **Portrait:** Replace `assets/profile-placeholder.svg` with a real portrait and update the alternative text in `index.html`.
- **CV and recommendation letters:** Add the referenced PDF files under `assets/`, then replace the bracketed filenames in `index.html`.
- **Research counters:** Replace `[ADD COUNT]` with verified numbers and add the numeric `data-count` attribute to each counter to enable its count-up animation.
- **Skill bars:** Update the displayed percentages and matching `data-level` values. They are illustrative self-ratings, not measured results.
- **Projects and timeline:** Replace the clearly marked project-result, date and experience placeholders with verified information. Project descriptions and article content are in `script.js`.
- **Chart:** The bee-venom chart values are sample data. Replace the labels and dataset in `initChart()` with real measurements and remove the sample-data note only after verification.
- **Gallery:** Replace the illustrative image URLs and captions in `index.html` with your own field images and confirm the species names and alt text.
- **Publications:** Replace bracketed citation details and placeholder links with verified records and working DOI/PDF URLs.
- **Social links:** Replace profile URL placeholders with your real accounts.
- **Site URL and sharing image:** Replace `[YOUR_SITE_URL]` in the Open Graph and Twitter metadata with the deployed absolute URL.
- **Contact form:** Create a form at [Formspree](https://formspree.io/) and replace `YOUR_FORM_ID` in the form action. Until configured, the page clearly reports that message delivery is unavailable.
- **Referee quotes:** Use only text approved by the named referees. Replace each recommendation-letter placeholder with its PDF file.
- **Newspaper links:** Replace each `[NEWSPAPER NAME]`, `[DATE]` and original-article link before publishing.

## Theme colors

Edit the CSS custom properties at the top of `style.css`. The `:root` block defines the light palette and `body.theme-dark` defines the dark palette. The navigation toggle stores the selected theme in local storage.

## Deploy

This static site can be deployed without a build command:

- **GitHub Pages:** Enable Pages for the repository branch and folder containing `index.html`.
- **Netlify:** Import the repository or drag the project folder into Netlify Drop; publish the project root.

Review all bracketed placeholders, sample data, image credits/rights, links and form configuration before deployment. Gallery images are illustrative; replace them with appropriately licensed, correctly captioned field photographs.
