import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TESTIMONIAL_PAGES = [
  [
    {
      quote:
        'ARCHEform transformed our Tribeca loft with astonishing restraint. Being able to walk through the 3D spatial model beforehand made every stone and lighting decision effortless.',
      name: 'Elena Rostova',
      role: 'Private Residence, New York',
      initials: 'ER',
    },
    {
      quote:
        'Their acoustic planning and custom blackened oak millwork completely changed how our flagship gallery feels. Every visitor comments on the stillness of the space.',
      name: 'Marcus Sterling',
      role: 'Sterling Gallery, London',
      initials: 'MS',
    },
    {
      quote:
        'From early concept sketches to white-glove art installation, the execution was surgical. Zero surprises on timeline and extraordinary attention to proportion.',
      name: 'Camille & Henrik Vance',
      role: 'Penthouse Commission, Zurich',
      initials: 'CV',
    },
  ],
  [
    {
      quote:
        'They captured our brief in a single viewing. The transition between smoked travertine, brushed steel, and indirect linear lighting feels museum-grade yet deeply livable.',
      name: 'Kenji Takahashi',
      role: 'Pavilion Residence, Kyoto',
      initials: 'KT',
    },
    {
      quote:
        'As a hospitality founder, lighting and flow make or break a venue. ARCHEform engineered an atmosphere that feels intimate at twenty guests or two hundred.',
      name: 'Soren Lindqvist',
      role: 'L\u2019\u00c9clipse Club, Paris',
      initials: 'SL',
    },
    {
      quote:
        'Working with the studio felt less like hiring decorators and more like collaborating with architectural directors. Every detail has a clear reason to exist.',
      name: 'Nadia Al-Mansoor',
      role: 'Private Villa, Milan',
      initials: 'NA',
    },
  ],
];

export default function Testimonials() {
  const prefersReducedMotion = useReducedMotion();
  const [page, setPage] = useState(0);
  const currentGroup = TESTIMONIAL_PAGES[page];

  function handlePrev() {
    setPage((prev) => (prev === 0 ? TESTIMONIAL_PAGES.length - 1 : prev - 1));
  }

  function handleNext() {
    setPage((prev) => (prev === TESTIMONIAL_PAGES.length - 1 ? 0 : prev + 1));
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-[#070708] py-24 sm:py-32 px-6 sm:px-10 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
          className="max-w-2xl mb-14 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#131316] border border-white/10 px-3.5 py-1 text-[11px] font-medium text-zinc-300 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            Testimonials
          </span>

          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-silver-gradient mb-4"
          >
            What Clients Say About Us
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Perspectives from homeowners, founders, and collectors whose spaces we have shaped.
          </p>
        </motion.div>

        {/* 3-Card Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentGroup.map((item) => (
            <motion.blockquote
              key={item.name}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
              className="rounded-2xl bg-[#0D0D0F] border border-white/10 p-7 flex flex-col justify-between min-h-[230px]"
            >
              <p className="text-sm text-zinc-300 leading-relaxed mb-8">
                &ldquo;{item.quote}&rdquo;
              </p>

              <footer className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white shrink-0">
                  {item.initials}
                </span>
                <div>
                  <cite className="not-italic block text-xs font-medium text-white">
                    {item.name}
                  </cite>
                  <span className="block text-[11px] text-zinc-500">{item.role}</span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Carousel Indicator & Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial pages">
            {TESTIMONIAL_PAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={page === idx}
                aria-label={`Show testimonial group ${idx + 1}`}
                onClick={() => setPage(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  page === idx ? 'w-10 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-9 h-9 rounded-full bg-[#131316] border border-white/15 text-zinc-300 hover:bg-white hover:text-[#070708] transition-colors flex items-center justify-center text-sm"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-9 h-9 rounded-full bg-[#131316] border border-white/15 text-zinc-300 hover:bg-white hover:text-[#070708] transition-colors flex items-center justify-center text-sm"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
