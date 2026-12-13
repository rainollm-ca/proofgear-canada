import type { Metadata } from 'next';
import Link from 'next/link';
import { OWNER_CREDIT } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About | ProofGear',
  description: 'Who runs ProofGear, how the faceless, proof-led method works, and where the site stands today.',
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-20">
      <p className="mono text-xs uppercase tracking-[0.28em] text-stone-500">About</p>
      <h1 className="serif mt-3 text-6xl tracking-[-0.055em] md:text-8xl">The product is the star. The proof does the talking.</h1>

      <div className="mt-10 space-y-6 text-xl leading-9 text-stone-700">
        <p>ProofGear is an independent review project owned and run by {OWNER_CREDIT.name} ({OWNER_CREDIT.handle}).</p>
      </div>

      <section className="mt-14">
        <h2 className="serif text-4xl tracking-[-0.04em]">Faceless and proof-led</h2>
        <div className="mt-6 space-y-6 text-xl leading-9 text-stone-700">
          <p>Faceless means no presenter and no personality to sell you on. A review should show the product, not a person: what it looks like out of the box, how it measures, how it is set up, and where it falls short.</p>
          <p>Proof-led means a claim should come with something you can check. For a hands-on review that is our own photos, video and measurements of the product itself. For a research note it is the reasoning and the things to check before buying, with no pretence that we handled the item.</p>
          <p>Every page is labelled with the kind of evidence behind it, and every recommendation should say who ought to skip the product. The full rubric is on the <Link className="underline" href="/method">method page</Link>.</p>
        </div>
      </section>

      <section className="mt-14 rounded-[2rem] border border-stone-200 bg-white/70 p-8">
        <h2 className="serif text-4xl tracking-[-0.04em]">Where the site stands today</h2>
        <div className="mt-6 space-y-6 text-xl leading-9 text-stone-700">
          <p>To be plain about it: every page published so far is a research note, not a hands-on review. The notes are short buying checklists written from research. They are not based on buying, handling or testing the products they describe, and none of them claims otherwise.</p>
          <p>Hands-on reviews, with our own photos and video of each product, are the next stage of the project. When one is published it will be labelled as hands-on, and the research notes will stay labelled as research notes.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="serif text-4xl tracking-[-0.04em]">How the site is paid for</h2>
        <div className="mt-6 space-y-6 text-xl leading-9 text-stone-700">
          <p>ProofGear may earn a commission when you buy through a link on a review page. That never changes a verdict, and brands cannot pay for one. Details are on the <Link className="underline" href="/affiliate-disclosure">disclosure page</Link>.</p>
          <p>Found a mistake, or want to ask something? See the <Link className="underline" href="/contact">contact page</Link>.</p>
        </div>
      </section>
    </main>
  );
}
