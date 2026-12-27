# Vectofly website

AI model rankings and research. Static HTML built by one Node script, plus one small Vercel function for live prices. There are no packages to install.

## Put it online with Vercel

1. Unzip the folder and upload its contents to a new GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Leave every setting as it is. `vercel.json` already sets the build command and output folder. Press **Deploy**.
4. Under **Settings > Domains**, add `vectofly.com`. If the domain is attached to another Vercel project, move it from there.

Or from a terminal inside this folder: `npx vercel --prod`

If you serve the site at `www.vectofly.com`, change `url` in `site.config.json` to match, so canonical links and the sitemap agree.

## Preview on your computer

Needs Node 20 or newer. Run `npm run dev`, then open http://localhost:3000

## After it is live

1. **Google Search Console:** add the site and submit `https://vectofly.com/sitemap.xml`. If you verify with a tag, paste its code into `googleSiteVerification` in `site.config.json`.
2. **Email:** make sure `contact@vectofly.com` receives mail before you apply for ads.
3. **AdSense:** your code (`ca-pub-7644045441600017`) is already in the head of every page that a person has fully reviewed and dated in `data/reviews.json`; `data/reads.json` holds the smaller "Published and read by" tag, which does not turn ads on (never on navigation, contact or legal pages), but it stays switched off until a visitor presses Accept in the cookie bar, and `ads.txt` is created on each build. In AdSense, add the site, check that `ads.txt` shows as found, and switch on Auto ads. To place fixed ad units as well, add their slot IDs under `slots` in `site.config.json`.
4. **Consent message:** in AdSense, open **Privacy & messaging** and publish the European regulations message. Google requires it for personalised ads in the EEA, UK and Switzerland.
5. **Analytics (optional):** add your ID to `googleAnalyticsId`. It will also wait for the visitor to accept.

## Update the rankings (any time, within 3 to 5 days)

The site tells visitors that data can be updated at any time and that each update takes 3 to 5 days at most. Keep to that:

1. **Keep the old scores:** copy `data/models.json` over `data/previous.json`. The home page uses it to show what moved.
2. **Scores:** edit `data/models.json`. Each model is one block. `aa` is the Artificial Analysis index, `eci` is Epoch, and `text`, `web` and `agent` are Arena boards. Use `null` for a missing number. A model gets its own page when it has a `note`.
3. **Date:** change `dataDate` in `site.config.json`.
4. **Update log:** add an entry at the top of `data/updates.json` that says what changed. If nothing moved, say so. The `highlights` lines appear in the "New data published" notice, which each visitor sees once per update.
5. **Home page:** edit `data/site.json` if the answer, picks or FAQs need to change.
6. Redeploy. Ranks, charts, model pages, the expected date and the sitemap are recalculated.

If a review is missed, the mark changes by itself to say that the update is overdue. To use a different schedule, change `updateDays` and the text under `cycle` in `data/site.json`.

Prices and the "Newly released models" list refresh by themselves through `/api/live`.

## Add an article

Copy any file in `content/posts`, change the text and the lines at the top, and redeploy. The page, schema, feed and sitemap update themselves. The author name comes from `author` in `site.config.json`.

Images, named after the page address:

- `static/thumbs/<page-address>.webp` at 1200 x 675, and `static/thumbs/<page-address>-640.webp` at 640 x 360
- `static/og/<page-address>.png` at 1200 x 630, for social sharing

Without them, the default images are used. The drawings for the first 25 articles are in `tools/thumbs.mjs`.

## Check before you publish

`npm run check` builds the site and tests every internal link, title, description and block of structured data.

## Our own studies

`python3 studies/run.py` recalculates the results behind the articles and writes `data/studies.json`. The list shown at `/our-studies` is in `studies/about.json`. Studies 1 to 28 read the saved scores in `studies/models-2026-12-25.json`, so their results stay the same as in the articles. After a data update, save a new copy for any new study.

`studies/risky_neighbours.py` needs `bandit`, and `studies/language_tokens.mjs` needs `gpt-tokenizer`. Both save their results in `studies/`.

## Consent

`content/clickio-consent.html` is Clickio's consent code, placed at the top of every page. Clickio's dialog appears in the regions chosen in the Clickio account. Where Clickio reports that a visitor is outside them, our own bar asks instead. The logic is in `static/site.js`.

## Page speed measurement

`clickioTag` in `site.config.json` holds the Clickio Web Vitals script. It loads only after a visitor accepts. `clickioInsights` holds the Clickio Data Insights tracking code and works the same way. Set either to an empty string to remove it.
