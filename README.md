# Carlo Acob — Portfolio

Personal portfolio site: **https://cacob37.github.io/carloaportfolio/**

Data analyst working in SQL, Python, Databricks and Tableau, relocating to Toronto.

## How it's built

- Hand-written HTML, CSS and a little vanilla JavaScript. No framework and no build step.
- Hosted on GitHub Pages, so pushing to `main` publishes the site.
- Self-hosted fonts and images. The only third party is [GoatCounter](https://www.goatcounter.com/),
  privacy-friendly analytics with no cookies, loaded with Subresource Integrity.
- Content Security Policy that allows only this site's files and the analytics endpoint.
  It forbids inline scripts and styles.
- Meets WCAG 2.1 AA contrast. Honours reduced-motion settings, works without JavaScript,
  and prints cleanly.

## Structure

```
index.html            the page
404.html              custom "not found" page
styles.css            all styles
assets/js/            page scripts (no inline scripts, as the CSP requires)
assets/img/           optimized WebP images
assets/fonts/         Inter (body) and Newsreader (headings), both SIL Open Font License
                      (OFL.txt, OFL-Newsreader.txt)
assets/Carlo-Acob-Resume.pdf
sitemap.xml
```
