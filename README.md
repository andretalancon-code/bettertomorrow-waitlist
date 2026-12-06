# BetterTomorrow waitlist

A dark, gold-accented landing page for the BetterTomorrow iPhone app waitlist.

Hosted on GitHub Pages at:

https://andretalancon-code.github.io/bettertomorrow-waitlist/

Do not use Netlify for this site.

## Signups

Signups post to a Google Form through the `formResponse` endpoint. Form ID and entry IDs live in the `CONFIG` object at the top of `script.js`. Do not put API keys or passwords in this repo.

## GitHub Pages

This site deploys from the `main` branch, folder `/` (root).

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/. Add `?preview=success` to preview the confirmation state.

## Fonts

Outfit is included under the SIL Open Font License in `fonts/OFL.txt`.
