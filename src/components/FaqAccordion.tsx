"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    question: "What is the minimum order quantity for M-Sand, P-Sand, and 20mm/40mm aggregates?",
    answer:
      "We dispatch directly from our own stone crusher unit starting from 1 unit (100 CFT) up to full multi-tipper daily project contracts using our Tata Prima, Ashok Leyland Captain, and BharatBenz fleet.",
  },
  {
    question: "Are weighbridge slips and GST invoices provided for bulk material deliveries?",
    answer:
      "Yes. Every crusher aggregate, M-Sand, P-Sand, and Spyder Solid Block dispatch includes calibrated weighbridge measurement slips and GST-compliant tax invoicing for contractors and corporate builders.",
  },
  {
    question: "Do excavator rentals (Volvo, Hitachi 210, JS 140, Hyundai 210) include operators?",
    answer:
      "Yes, all excavator deployments include experienced, safety-certified operators. Hourly, shift, and monthly contract terms (with or without diesel supply) can be tailored through our dispatch desk.",
  },
  {
    question: "What sizes are available in Spyder Construction Solid Blocks?",
    answer:
      "We manufacture vibro-compacted 4-inch (400x100x200 mm), 6-inch (400x150x200 mm), and 8-inch (400x200x200 mm) high-density solid concrete blocks using our own crusher aggregates and 14-day curing.",
  },
  {
    question: "Where are the Spyderzlink boarding points between Udumalpet and Chennai?",
    answer:
      "Nightly coaches operate both ways between Udumalpet (Bus Stand / Bypass) and Chennai (Koyambedu, Kilambakkam & Tambaram). Private group coach charters are also available across Tamil Nadu.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section className="py-20 bg-white border-b border-slate-200" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container-enterprise grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold">
            Operations &amp; Dispatch FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold text-slate-950"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Clear procurement, fleet deployment, quality certification, and Spyderzlink transit details.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-slate-950 group-hover:text-amber-700 transition-colors">
                    {faq.question}
                  </span>
                  <span className="w-7 h-7 rounded-md border border-slate-200 flex items-center justify-center shrink-0 text-slate-600">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-8">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
