import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT_EMAIL, analyticsEnabled } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy | ProofGear',
  description: 'What ProofGear collects, which cookies may be set, how Amazon links work, and how to get in touch.',
};

const h2 = 'serif mt-14 text-4xl tracking-[-0.04em]';
const body = 'mt-6 space-y-6 text-xl leading-9 text-stone-700';

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-20">
      <h1 className="serif text-6xl tracking-[-0.055em]">Privacy Policy</h1>
      <p className="mono mt-6 text-xs uppercase tracking-[0.28em] text-stone-500">Last updated December 13, 2026</p>

      <div className={body}>
        <p>ProofGear is a small, read-only review site. There are no accounts, no comments, no newsletter sign-up and no checkout here. This page explains what is and is not collected when you visit.</p>
      </div>

      <h2 className={h2}>What we collect</h2>
      <div className={body}>
        <p>We do not ask for your name, email address or any other personal details to read the site.</p>
        <p>Like almost every website, the servers and network providers that deliver these pages keep standard technical logs: IP address, browser type, the page requested and the time. These logs are used for security and reliability. Our content delivery provider, Cloudflare, may also set a cookie that is strictly needed to tell real visitors from automated traffic.</p>
        <p>If you email us, we receive your email address and whatever you choose to write, and we use them only to reply.</p>
      </div>

      <h2 className={h2}>Analytics</h2>
      <div className={body}>
        {analyticsEnabled ? (
          <>
            <p>This site uses Google Analytics 4, a service from Google, to understand in aggregate which pages are read and how visitors arrive. Google Analytics sets cookies in your browser (for example <code>_ga</code>) and collects information such as the pages you view, your approximate location derived from your IP address, and your device and browser type. Google processes this information on its own servers.</p>
            <p>We use these reports only to improve the site. We do not use them to identify you, and we do not sell this information.</p>
            <p>You can stop this at any time by blocking or deleting cookies in your browser, or by installing <a className="underline" href="https://tools.google.com/dlpage/gaoptout" rel="noopener noreferrer" target="_blank">Google&rsquo;s Analytics opt-out browser add-on</a>. Google explains how it handles this data in its <a className="underline" href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">privacy policy</a>.</p>
          </>
        ) : (
          <p>This site does not currently run any analytics. If Google Analytics 4 is switched on in future, this section will be replaced at the same moment with a description of what it collects, the cookies it sets and how to opt out.</p>
        )}
      </div>

      <h2 className={h2}>Cookies</h2>
      <div className={body}>
        <p>A cookie is a small file a website stores in your browser. ProofGear itself does not use cookies for advertising, and the pages work with cookies switched off.</p>
        <p>Cookies you may meet in connection with this site come from third parties: {analyticsEnabled ? 'Google Analytics, as described above; ' : ''}Cloudflare, for security as described above; and Amazon, once you follow a link to it, as described below. You can block or delete cookies in your browser settings at any time.</p>
      </div>

      <h2 className={h2}>Amazon and other third parties</h2>
      <div className={body}>
        <p>ProofGear takes part in the Amazon Associates programme. Review pages may contain links to Amazon that carry our tracking ID. As an Amazon Associate I earn from qualifying purchases.</p>
        <p>When you select one of those links you leave this site and arrive at Amazon. Amazon is a third party: it may set cookies in your browser and collect information about your visit and any purchase, under its own privacy notice, so that it can credit the referral. We do not control those cookies.</p>
        <p>Amazon reports to us only totals, such as the number of clicks and the items ordered. We do not see who clicked or who bought.</p>
        <p>Any other external site we link to is likewise governed by its own privacy policy, not this one. More about how links are paid for is on the <Link className="underline" href="/affiliate-disclosure">disclosure page</Link>.</p>
      </div>

      <h2 className={h2}>Children</h2>
      <div className={body}>
        <p>This site is written for adults and is not directed at children. We do not knowingly collect information from children.</p>
      </div>

      <h2 className={h2}>Changes to this policy</h2>
      <div className={body}>
        <p>If what the site collects changes, this page will be updated first and the date at the top will change.</p>
      </div>

      <h2 className={h2}>Get in touch</h2>
      <div className={body}>
        <p>For any privacy question, or to ask what we hold about you from an email you sent and have it deleted, write to <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. There is also a <Link className="underline" href="/contact">contact page</Link>.</p>
      </div>
    </main>
  );
}
