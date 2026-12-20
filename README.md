# Abdullah [CONFIRM FULL NAME] — Agricultural Entomology Portfolio

A responsive multi-page portfolio built with semantic HTML, CSS and vanilla JavaScript. It includes research and project case studies, a career timeline, grouped certification tabs, filterable projects, native detail dialogs, a light-only theme and a contact form that prepares an email in the visitor's email app.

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
- **Contact and social profiles:** Update the contact links and the form's `data-recipient` on `contact.html` with the correct destinations.
- **Projects and timeline:** Keep the details in `research-work.html` and `experience-growth.html` current.
- **Articles:** Add the newspaper name, publication date and original article URLs.
- **Certifications:** The 86 supplied credential records, award dates and available verification links are in `assets/portfolio-certifications.js`. Update those records when certificates change; only use real verification URLs.
- **Contact form:** The form validates fields in the browser and prepares a message in the visitor's default email app using the configured recipient. The website does not receive or send the message; visitors must review and send it from their email app. Automatic delivery requires a server-side form service.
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
