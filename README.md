# Nephrofoundation

Patient-facing nephrology practice website for Dr. Vignesh Subramani in Dharmapuri, Tamil Nadu. The site uses static HTML, shared CSS, and a small JavaScript file for the existing analytics integration.

## Preview locally

Start a static server from the repository root:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/Index.html](http://localhost:8000/Index.html). The capitalised filename preserves the existing project entry point.

## Edit content

- `Index.html` contains the practice profile, services, and appointment details.
- `about.html` contains the doctor’s training and experience. The "two years" of nephrology practice (stated December 2026) also appears in `Index.html`; update both each year.
- `services.html` lists the service pages in `services/`.
- State only confirmed facts. Do not add patient counts, satisfaction scores, or rankings without evidence.
- `education.html` lists the patient guides in `articles/`.
- `articles/ta/` holds Tamil versions of the guides, with the same file names. Change both versions together. The seven newest guides are in English only.
- `printables/` holds bilingual sheets. Each should print on one A4 page.
- `articles/high-creatinine.html` contains the English and Tamil guides. Keep both versions in sync when changing clinical advice.
- `sitemap.xml` lists the site's canonical URLs. Add a URL here and to the education index when you add a public article.

Confirm OPD hours, contact routes, credentials, and procedure availability with the practice before updating them. Add a visible review date to a medical guide after clinician review.
