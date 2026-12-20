# Abdullah [CONFIRM FULL NAME] — Agricultural Entomology Portfolio

A responsive multi-page portfolio built with semantic HTML, CSS and vanilla JavaScript. It includes a research portfolio, career timeline, grouped certifications, filterable projects, native detail dialogs, an accessible Chart.js sample chart and an email-app contact form.

## Pages

- `index.html` — Home
- `about.html` — About, education, honors and languages
- `research-work.html` — Research interests, skills, projects and articles
- `experience-growth.html` — Experience, volunteering, memberships and certifications
- `contact.html` — Recommendations, contact form and social links

## Run locally

Start a static server from the project directory so page-to-page navigation and local assets work consistently:

```sh
npx serve .
```

There is no build step. Google Fonts, AOS, Lucide icons and Chart.js are loaded from CDNs. Content remains visible if AOS is unavailable; the sample chart includes a text fallback and data table.

## Personalize before publishing

- **Name, degree and location:** Confirm the full name and Multan location, then replace `[CONFIRM FULL NAME]`, `[CONFIRM]` and `[ADD FIELD]`.
- **Portrait:** Replace `assets/profile-placeholder.svg` with a personal photograph and update the image alt text in `index.html`.
- **CV and recommendation letters:** Add the PDFs under `assets/` and update their links on the relevant page.
- **Contact and social profiles:** Update the contact links and the `mailto:` recipient on `contact.html` with the correct destinations.
- **Projects and timeline:** Add the marked project tools/details and the Jugnoo Foods & Beverages internship description. The other experience and project facts are based on the supplied information.
- **Articles:** Add the newspaper name, publication date and original article URLs.
- **Certifications:** The 86 supplied credential records, award dates and available verification links are in `assets/portfolio-certifications.js`. Update those records when certificates change; only use real verification URLs.
- **Chart:** Values are explicitly sample data. Replace the labels and dataset in `initChart()` with real measurements and remove the sample-data note only after verification.
- **Contact form:** The form opens the visitor's default email app with the message addressed to the configured `mailto:` recipient. Visitors must send the email from that app; automatic delivery requires a server-side form service.
- **Open Graph / social sharing:** Replace `[YOUR_SITE_URL]` with the deployed absolute site URL.

## Theme colors

Edit the CSS custom properties at the top of `style.css`. `:root` contains the light palette; `:root[data-theme="dark"]` contains the dark palette. The toggle keeps its state in memory only and does not use local storage.

## Deploy

This static site needs no build command:

- **GitHub Pages:** Enable Pages for the repository branch and folder containing `index.html`.
- **Netlify:** Import the repository or drag the project folder into Netlify Drop; publish the project root.

Review all bracketed placeholders, sample data, links, photo rights and form configuration before deployment.
