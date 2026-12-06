# BetterTomorrow waitlist

A dark, gold-accented landing page for the BetterTomorrow iPhone app waitlist.

Hosted on GitHub Pages at:

https://andretalancon-code.github.io/bettertomorrow-waitlist/

Do not use Netlify for this site.

## Before publishing

Signups post to a Google Form through the `formResponse` endpoint. Open `script.js` and replace the placeholders in `CONFIG` with the real form ID and `entry.XXXXX` field IDs:

```js
const CONFIG = {
  formId: "YOUR_GOOGLE_FORM_ID",
  entries: {
    email: "entry.XXXXXXXX",
    firstName: "entry.XXXXXXXX",
    goal: "entry.XXXXXXXX",
    hasIphone: "entry.XXXXXXXX",
  },
};
```

The form should collect email (required), first name (optional), main goal, and whether the person has an iPhone. Do not put API keys or passwords in this repo.

Do not enable GitHub Pages until those IDs are in place, or signups will not be saved.

## Enable GitHub Pages

In the repository settings, set Pages to deploy from the `main` branch, folder `/` (root). The site will be available at the URL above after a minute or two.

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/. Add `?preview=success` to preview the confirmation state.

## Fonts

Outfit is included under the SIL Open Font License in `fonts/OFL.txt`.
