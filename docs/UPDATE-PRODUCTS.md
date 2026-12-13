# Updating ProofGear Products / Reviews

Primary data file:

```text
src/data/reviews.json
```

Each review supports:

```json
{
  "slug": "usb-c-hub-checklist",
  "title": "USB-C Hub Checklist",
  "category": "Tech accessories",
  "summary": "Short teaser shown in cards.",
  "verdict": "Bottom-line buyer recommendation.",
  "points": ["Point 1", "Point 2", "Point 3"],
  "score": 78,
  "tag": "Buy | Skip | Wait | Check",
  "asin": "",
  "updatedAt": "YYYY-MM-DD"
}
```

`tag` here is the verdict label shown on the page. It is not the Amazon tracking ID.

## Amazon links

- `asin` is the Amazon product ID: the 10 characters after `/dp/` in a product page address. Leave it empty when the review has no single product to link.
- Never paste a full Amazon link or a tracking ID into the data. The site builds one tagged link per review in `src/lib/amazon.ts` from two build-time settings:
  - `NEXT_PUBLIC_AMAZON_TAG`: the Associates tracking ID. When it is empty, no Amazon button is rendered on any page.
  - `NEXT_PUBLIC_AMAZON_DOMAIN`: the marketplace host, default `www.amazon.com`.
- The button reads "View on Amazon" and carries `rel="nofollow sponsored noopener noreferrer"`.
- Only link product pages. Search-result links are not supported.

To preview links locally, copy `.env.example` to `.env.local` and fill in the tracking ID there. `.env.local` is ignored by git.

## Update flow

From the repository root:

```bash
git checkout main && git pull
git checkout -b orca/<short-task-name>
node scripts/add-review.mjs
npm run lint
npm run build
git add src/data/reviews.json
git commit -m "Add ProofGear review: <product>"
git push -u origin orca/<short-task-name>
```

Then open a pull request to `main`. Never push to `main` directly.

Nothing goes live until the owner approves a deploy; merging a pull request is not approval to deploy.

## Amazon Associates rules

- Link to Amazon only through the tagged link the site builds.
- Keep disclosure visible: “As an Amazon Associate I earn from qualifying purchases.”
- Do not ask people to use links to support you.
- Do not claim hands-on testing unless it actually happened.
- Do not type Amazon prices or star ratings, copy Amazon review text, or save images from Amazon.
