// The one place Amazon links are built.
//
// Reviews store only a product ID (ASIN). The Associates tag and the
// marketplace come from build-time settings, so the tag is never written
// into the repo and can be changed without touching review data:
//
//   NEXT_PUBLIC_AMAZON_TAG     the Associates tracking ID (no default)
//   NEXT_PUBLIC_AMAZON_DOMAIN  the marketplace host (default www.amazon.com)
//
// With no tag set, or no product ID on a review, there is no link at all.

export const DEFAULT_AMAZON_DOMAIN = 'www.amazon.com';

/** rel value every Amazon link must carry. */
export const AMAZON_LINK_REL = 'nofollow sponsored noopener noreferrer';

const ASIN_PATTERN = /^[A-Z0-9]{10}$/;
const TAG_PATTERN = /^[a-z0-9][a-z0-9-]*-\d{2}$/i;
const DOMAIN_PATTERN = /^(www\.)?amazon\.(com|ca|co\.uk|com\.au|de|fr|it|es|nl|se|pl|com\.be|co\.jp|in|com\.mx|com\.br|sg|ae|sa|eg|com\.tr)$/;

export type AmazonSettings = { tag?: string; domain?: string };

/**
 * Returns the tagged product link, or null when there is nothing to link
 * (no tag configured, or no product ID). Throws on a malformed value so a
 * typo fails the build instead of shipping a link that earns nothing.
 */
export function buildAmazonUrl(asin: string | undefined, settings: AmazonSettings): string | null {
  const tag = settings.tag?.trim() ?? '';
  const id = asin?.trim() ?? '';
  if (!tag || !id) return null;

  const domain = (settings.domain?.trim() || DEFAULT_AMAZON_DOMAIN).toLowerCase();
  if (!ASIN_PATTERN.test(id)) throw new Error(`Invalid Amazon product ID (ASIN): "${id}"`);
  if (!TAG_PATTERN.test(tag)) throw new Error('NEXT_PUBLIC_AMAZON_TAG does not look like an Associates tracking ID (for example "name-20")');
  if (!DOMAIN_PATTERN.test(domain)) throw new Error(`NEXT_PUBLIC_AMAZON_DOMAIN is not an Amazon marketplace host: "${domain}"`);

  const host = domain.startsWith('www.') ? domain : `www.${domain}`;
  return `https://${host}/dp/${id}?tag=${encodeURIComponent(tag)}`;
}

/** Tagged link for a product ID using the site's build-time settings. */
export function amazonUrl(asin: string | undefined): string | null {
  return buildAmazonUrl(asin, {
    tag: process.env.NEXT_PUBLIC_AMAZON_TAG,
    domain: process.env.NEXT_PUBLIC_AMAZON_DOMAIN,
  });
}
