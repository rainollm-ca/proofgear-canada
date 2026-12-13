// Shared site facts used by the footer and the policy pages.

/** Required wording for Amazon Associates. Do not paraphrase it. */
export const AMAZON_DISCLOSURE = 'As an Amazon Associate I earn from qualifying purchases.';

export const CONTACT_EMAIL = 'proofgear@rainomotion.com';

export const OWNER_CREDIT = { name: 'Dr. Rabea Alomar', handle: '@dr.rabeai' };

/** True when this build includes the Google Analytics tag (see layout.tsx). */
export const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID);
