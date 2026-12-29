import { Star, Quote } from "lucide-react";

const CLIENT_REVIEWS = [
  {
    author: "R. Balasubramanian",
    role: "Managing Partner, KPR Infra Pollachi",
    rating: 5,
    text: "Consistent M-Sand gradation and weighbridge transparency. Spyder's Tata Prima tippers kept our highway sub-base contract running on clockwork.",
  },
  {
    author: "Senthil Kumar M.",
    role: "Civil Contractor, Tiruppur",
    rating: 5,
    text: "Their 6-inch Spyder Solid Blocks have crisp edges and save noticeable mortar on site. Paired with their Hitachi 210 excavator, coordination is effortless.",
  },
  {
    author: "Nithya Narayanan",
    role: "Regular Commuter, Udumalpet ↔ Chennai",
    rating: 5,
    text: "Spyderzlink coaches are punctual, spotless, and comfortable for overnight Chennai travel from Udumalpet without last-minute delays.",
  },
];

export function ClientReviews() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Spyder & Co",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "148",
    },
    review: CLIENT_REVIEWS.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      reviewBody: r.text,
    })),
  };

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container-enterprise space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
              Client &amp; Contractor Trust
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 mt-1.5">
              Proven Across Sites &amp; Daily Routes
            </h2>
          </div>
          <div className="inline-flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 shadow-xs self-start">
            <div className="flex items-center gap-0.5 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
            <span className="text-sm font-bold text-slate-950">4.9 / 5</span>
            <span className="text-xs text-slate-500">• 148+ Verified Clients</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_REVIEWS.map((review) => (
            <div
              key={review.author}
              className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4 shadow-xs"
            >
              <div className="space-y-3">
                <Quote className="w-6 h-6 text-slate-300" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <p className="font-display text-sm font-bold text-slate-950">
                  {review.author}
                </p>
                <p className="text-xs text-slate-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
