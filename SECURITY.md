# Security Policy

This repository is a static personal portfolio website. It has no application
backend, database or user accounts, and it does not store visitor data.

The contact form validates fields in the browser and prepares a message in the
visitor's email app. The site has no email API or form-submission endpoint;
visitors must review and send the message themselves. After sending, the
visitor's email provider handles the message. Do not enter sensitive
information into the form.

The site loads Google Fonts and the AOS animation library from third-party
CDNs.

## Reporting a Vulnerability

If you find a security issue in the site's code, configuration or external
resource handling, please email abdullah_ento@outlook.com instead of opening a
public issue. Include the affected page or file, steps to reproduce, and the
potential impact. Avoid sharing sensitive details publicly until the issue has
been reviewed.

I will reply within 7 days. If the report is valid, I will fix it as soon as I
can and credit you if you wish. If it is not a vulnerability, I will explain
why.
