# Final Lighthouse verification (after hosting)

No Lighthouse score is available for V6 in the current environment. Do not reuse the old placeholder-site numbers or the generated promotional illustration.

1. Deploy the root project on Vercel and open the actual HTTPS URL in Chrome in an incognito window with extensions disabled.
2. Open DevTools (F12), Lighthouse tab, Navigation mode, select Performance, Accessibility, Best Practices and SEO. Choose Mobile and Analyze page load.
3. Repeat for Desktop. Run each three times; use the median performance score and investigate the reported audits. Save each report as JSON or HTML.
4. Aim for 95+ performance and 100 in other categories where feasible, but use actual measured results only. In particular verify LCP, CLS, render blocking, image sizing and accessibility labels/contrast.
5. Check DevTools Network and Console for failed assets or CSP violations. Confirm mobile and desktop hero motion, programme, ticket calculator, language toggle, and demonstration forms. Use a phone where possible.

Optional CLI (downloads Lighthouse and requires network, outside this dependency-free project):

```
npx --yes lighthouse https://YOUR-VERCEL-URL --output=html --output-path=./lighthouse-mobile.html
npx --yes lighthouse https://YOUR-VERCEL-URL --preset=desktop --output=html --output-path=./lighthouse-desktop.html
```

Do not install extra packages into the deployment root merely to run audits. Lighthouse lab results do not establish real-user Core Web Vitals.
