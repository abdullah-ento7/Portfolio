# Abdullah [CONFIRM FULL NAME] — Agricultural Entomology Portfolio

A responsive multi-page portfolio built with semantic HTML, CSS and vanilla JavaScript. It includes a research portfolio, career timeline, grouped certification tabs, filterable projects, native detail dialogs, a measured-results chart, light/dark themes and an email-app contact form.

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

There is no build step. Google Fonts, AOS and Chart.js are loaded from CDNs. Content remains visible if AOS is unavailable, and the chart includes a text description of its data.

## Personalize before publishing

- **Name, degree and location:** Confirm the full name and Multan location, then replace `[CONFIRM FULL NAME]`, `[CONFIRM]` and `[ADD FIELD]`.
- **Portrait:** Replace `assets/profile-picture.webp` with a personal photograph and update its alt text and Open Graph image references in the HTML pages.
- **CV and recommendation letters:** Add the PDFs under `assets/` and update their links on the relevant page.
- **Contact and social profiles:** Update the contact links and the `mailto:` recipient on `contact.html` with the correct destinations.
- **Projects and timeline:** Keep the details in `research-work.html` and `experience-growth.html` current.
- **Articles:** Add the newspaper name, publication date and original article URLs.
- **Certifications:** The 86 supplied credential records, award dates and available verification links are in `assets/portfolio-certifications.js`. Update those records when certificates change; only use real verification URLs.
- **Contact form:** The form opens the visitor's default email app with the message addressed to the configured `mailto:` recipient. Visitors must send the email from that app; automatic delivery requires a server-side form service.
- **Open Graph / social sharing:** Update the absolute site URL in the Open Graph metadata in all five HTML pages if the deployment domain changes. The current URL is `https://abdullahento.vercel.app`.

## Themes and chart

The theme toggle follows the visitor's system preference on first load and can be changed from the footer. The selection is not saved between visits. Light and dark palette values are CSS custom properties at the top of `style.css`.

The bee-venom chart presents only the supplied peak-yield result (0.15 mg at a 45-minute interval); it does not invent or interpolate other measurements.

## Deploy

This static site needs no build command:

- **GitHub Pages:** Enable Pages for the repository branch and folder containing `index.html`.
- **Netlify:** Import the repository or drag the project folder into Netlify Drop; publish the project root.

Review the remaining bracketed placeholders, credential dates, links, photo rights and form configuration before deployment.
