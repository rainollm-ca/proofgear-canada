# ProofGear Canada

Static affiliate-review readiness site for Amazon Associates Canada application.

## Analytics / verification placeholders

Set these at build/deploy time when the owner provides the account details:

- `NEXT_PUBLIC_GA4_MEASUREMENT_ID` — injects the GA4 tag.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — injects the Google Search Console verification meta tag.

Do not store raw credentials or private tokens in this repo.

In Docker these are build arguments (`--build-arg NAME=value`); the `Dockerfile` passes them to `next build`. They are public values that end up in the page source, not secrets.

## Commands

```bash
npm ci          # install the pinned versions
npm run lint    # ESLint with the Next.js rules
npm run build   # static export to out/
```

Dependency versions are pinned exactly in `package.json`. Update them on purpose, one pull request at a time.
