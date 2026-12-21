# Abdullah: Agricultural Entomology Portfolio

A responsive multi-page portfolio built with semantic HTML, CSS and vanilla JavaScript. It includes research and project case studies, a career timeline, grouped certification tabs, filterable projects, native detail dialogs, a light-only theme and a Web3Forms contact form protected by hCaptcha.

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

There is no build step. Google Fonts and AOS are loaded from CDNs. Content remains visible if AOS is unavailable.

## Personalize before publishing

- **Name, degree and location:** Confirm the full name and Multan location, then replace `[CONFIRM FULL NAME]`, `[CONFIRM]` and `[ADD FIELD]`.
- **Portrait:** Replace `assets/profile-picture.webp` with a personal photograph and update its alt text and Open Graph image references in the HTML pages.
- **CV and recommendation letters:** Add the PDFs under `assets/` and update their links on the relevant page.
- **Contact and social profiles:** Update the contact links on `contact.html` with the correct destinations. The contact form uses the Web3Forms access key configured in its hidden `access_key` field.
- **Projects and timeline:** Keep the details in `research-work.html` and `experience-growth.html` current.
- **Articles:** Add the newspaper name, publication date and original article URLs.
- **Certifications:** The 86 supplied credential records, award dates and available verification links are in `assets/portfolio-certifications.js`. Update those records when certificates change; only use real verification URLs.
- **Contact form:** Messages are submitted to Web3Forms and delivered to the email address configured for the access key. hCaptcha is included; enable hCaptcha for the form in the Web3Forms dashboard. The access key is intended for use in public-facing forms, but can be regenerated from the dashboard if needed.
- **Open Graph / social sharing:** Update the absolute site URL in the Open Graph metadata in all five HTML pages if the deployment domain changes. The current URL is `https://abdullahento.vercel.app`.

## Theme

The site uses a light-only theme. Palette values are defined as CSS custom properties at the top of `style.css`.

## Security

See [SECURITY.md](./SECURITY.md) for the site's data handling and vulnerability reporting policy.

## Deploy

This static site needs no build command:

- **GitHub Pages:** Enable Pages for the repository branch and folder containing `index.html`.
- **Netlify:** Import the repository or drag the project folder into Netlify Drop; publish the project root.

Review the remaining bracketed placeholders, credential dates, links, photo rights and form configuration before deployment.
