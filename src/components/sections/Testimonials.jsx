import { ExternalLink } from "lucide-react";

const GOOGLE_LISTING_URL = "https://maps.app.goo.gl/iMMGMqeUEK3JTjeWA";
const GOOGLE_REVIEW_URL = "https://g.page/r/CUN01PWWCME2EBM/review";
const reviews = [
  {
    name: "Joackim Jacob",
    quote: "He was very professional, kind, and made me feel comfortable throughout the entire process.",
  },
  {
    name: "Georgy George",
    quote: "Wonderful service! The phlebotomist was punctual, courteous…",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-background px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-heading text-3xl font-semibold text-primary">What our patients say</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {reviews.map(review => (
            <figure key={review.name} className="rounded-xl bg-white p-6 shadow-gt">
              <blockquote className="text-lg leading-relaxed text-foreground/80">“{review.quote}”</blockquote>
              <figcaption className="mt-4 font-semibold text-primary">{review.name} · Google review excerpt</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-primary underline">
            Read our Google reviews <ExternalLink className="h-4 w-4" />
          </a>
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 text-foreground/70 underline">
            Share your experience <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
