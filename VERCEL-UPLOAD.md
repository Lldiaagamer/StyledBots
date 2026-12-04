# Vercel upload

Upload the entire project folder. The root entry is `index.html`.

The live key is already included in the server-side proxy fallback, so you can deploy immediately. You may optionally set `RESET_API_KEY` to override it. The app loads provider product slugs through `/api/products`; reset requests then send the selected slug and license key through `/api/reset`. Optionally set `RESET_API_URL` to `https://resetapi.site/api/v1/reset`. Never put the live key in browser code.

Use Framework Preset: Other; Build Command: empty; Output Directory: `.`.
