import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { ProgressBar } from '@/components/motion';

const ga4MeasurementId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  title: 'ProofGear Canada — Desk Gear Reviews Without Hype',
  description: 'Canada-first proof-led reviews of desk, tech, and productivity gear for people who work long hours.',
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {ga4MeasurementId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ga4MeasurementId}');`}
            </Script>
          </>
        ) : null}
        <ProgressBar />
        <SiteHeader />
        {children}
        <footer className="mx-auto max-w-7xl px-5 py-12 text-sm text-stone-500">
          <div className="border-t border-stone-200 pt-8">
            ProofGear Canada is an independent review project. Affiliate links may earn commission. No fake hands-on testing.
          </div>
        </footer>
      </body>
    </html>
  );
}
