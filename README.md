# Signature HomeWorks website

The Hugo site for signaturehomeworks.com. There is no external theme: the
layouts, styles and content are all in this folder.

## Run it locally

```
hugo server
```

Then open http://localhost:1313. It was built and checked with Hugo 0.172.1,
which `netlify.toml` pins for Netlify.

## Where it runs

- Source: the GitHub repository `123holdings/signaturehomeworks`, branch `main`.
- Hosting: Netlify. Every push to `main` redeploys. The build command, publish
  folder and Hugo version come from `netlify.toml`.
- The contact form is the Netlify form `estimate`.
- Payments: the Pay page links to a Square payment link where the customer
  enters the amount. Edit the link in Square under Payment links.
- Domain: signaturehomeworks.com, registered at GoDaddy, with DNS at Cloudflare
  pointing to the Netlify project.

## What to edit

| To change | Edit |
| --- | --- |
| Phone, email, Google rating and review count, Square link | `hugo.toml`, under `[params]` |
| Reviews in the scroller and on the Reviews page | `data/reviews.yaml` |
| Before and after photos | `data/work.yaml`, with photos in `assets/img/work/` |
| Certifications | `data/certifications.yaml` |
| Page text | `content/` |

This repository is public. Strip location data from photos before adding them,
and do not commit customer addresses, invoices or documents.
