import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const FAQS = [
  {
    question: 'What architectural services are included?',
    answer:
      'Every commission covers spatial planning, custom millwork and lighting architecture, tactile material sourcing, 3D spatial previews, contractor coordination, and final white-glove installation.',
  },
  {
    question: 'How does the 3D spatial walkthrough work?',
    answer:
      'Before construction or procurement begins, we model your space as an interactive 3D twin so you can inspect proportions, sightlines, and surface finishes directly from your browser.',
  },
  {
    question: 'Do you take commissions outside New York and London?',
    answer:
      'Yes. We regularly execute private residential and boutique hospitality commissions across Europe, North America, and Japan, combining remote 3D review milestones with on-site direction.',
  },
  {
    question: 'How long does a typical residence take?',
    answer:
      'Single-room Concept engagements complete within 4 to 6 weeks. Full Signature residences typically span 4 to 8 months depending on structural scope and bespoke fabrication lead times.',
  },
  {
    question: 'How do I initiate a private consultation?',
    answer:
      'Use the consultation dossier below to share your location, project type, and estimated timeline. A senior design partner will respond within two business days.',
  },
];

export default function FAQ() {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(1);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#070708] py-24 sm:py-32 px-6 sm:px-10 lg:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Intro */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#131316] border border-white/10 px-3.5 py-1 text-[11px] font-medium text-zinc-300 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            FAQ
          </span>

          <h2
            id="faq-heading"
            className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-silver-gradient mb-4"
          >
            Your Questions Answered
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-sm">
            We&apos;ve compiled clear answers to help you plan your architectural commission with confidence.
          </p>
        </motion.div>

        {/* Right High-Contrast Accordion */}
        <div className="lg:col-span-7 space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? 'bg-white text-[#070708] border-white shadow-[0_18px_45px_rgba(255,255,255,0.08)]'
                    : 'bg-[#0D0D0F] text-[#F5F5F7] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-medium">{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-sm shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#070708]/10 text-[#070708]'
                        : 'bg-white/[0.06] text-zinc-300'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-xs sm:text-sm leading-relaxed text-zinc-600">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
