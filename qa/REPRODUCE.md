# Reproduce the targeted QA checks

Build with `npm run build`. The included Python scripts use optional testing-only packages (`playwright`, `beautifulsoup4`, `pillow`) installed separately, not production dependencies. With a Python virtual environment activated:

```bash
python -m pip install playwright beautifulsoup4 pillow
python -m playwright install chromium
python qa/browser-regression.py
python qa/accessibility-review.py
```

Set `CHROMIUM_PATH` if using a separate Chromium binary. The scripts embed production resources rather than navigating over HTTP, overwrite their corresponding QA JSON files and refresh four documentation captures. They test the selected interactions/contrast states, not full browser/network/CSP behavior. See `TESTING.md` and `qa/LIGHTHOUSE.md` for scope and live checks. Older Node QA scripts and reports are retained solely as historical reference; they may require unavailable packages and should not be run as the production build.
