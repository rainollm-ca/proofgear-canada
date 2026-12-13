import type { Metadata } from 'next';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact | ProofGear',
  description: 'How to reach ProofGear about corrections, review requests, or disclosure and privacy questions.',
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-20">
      <h1 className="serif text-6xl tracking-[-0.055em]">Contact</h1>
      <p className="mt-8 text-xl leading-9 text-stone-700">For corrections, review requests, or disclosure and privacy questions, contact <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Brands may send factual specs or support documents. Editorial verdicts stay independent.</p>
    </main>
  );
}
