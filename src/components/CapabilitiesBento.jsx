import { motion, useReducedMotion } from 'framer-motion';

const SPEC_ITEMS = [
  { label: 'Acoustic Balance', rating: 5 },
  { label: 'Daylight Index', rating: 5 },
  { label: 'Monolithic Stone', rating: 5 },
  { label: 'Bespoke Millwork', rating: 5 },
];

const TYPOLOGY_CARDS = [
  {
    title: 'Penthouse Lofts',
    count: '14 Spaces',
    rotate: '-rotate-6',
    offset: 'translate-x-2',
  },
  {
    title: 'Private Villas',
    count: '09 Spaces',
    rotate: 'rotate-3',
    offset: '-translate-x-2',
  },
  {
    title: 'Boutique Suites',
    count: '11 Spaces',
    rotate: '-rotate-2',
    offset: 'translate-x-4',
  },
];

export default function CapabilitiesBento() {
  const prefersReducedMotion = useReducedMotion();

  const cardMotion = (delay = 0) => ({
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.65,
      delay: prefersReducedMotion ? 0 : delay,
      ease: 'easeOut',
    },
  });

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#070708] py-24 sm:py-32 px-6 sm:px-10 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div {...cardMotion(0)} className="max-w-2xl mb-14 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#131316] border border-white/10 px-3.5 py-1 text-[11px] font-medium text-zinc-300 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            Features
          </span>

          <h2
            id="capabilities-heading"
            className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-silver-gradient mb-4"
          >
            Interior Design That Delivers Real Craft
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Our studio workflow combines spatial rigor, tactile stone and timber curation, and real-time 3D visualization—with zero guesswork.
          </p>
        </motion.div>

        {/* 2x2 Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Card 1: Floating Architectural Specification Pills */}
          <motion.div
            {...cardMotion(0.05)}
            className="group relative rounded-3xl bg-[#0D0D0F] bg-fluted-dark border border-white/[0.08] p-7 sm:p-9 min-h-[340px] flex flex-col justify-between overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto py-4">
              {SPEC_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#151518]/95 border border-white/10 px-4 py-3.5 shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5"
                >
                  <p className="text-[11px] text-zinc-400 mb-1.5">{item.label}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest text-white">
                      {'★'.repeat(item.rating)}
                    </span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                      Audited
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-medium text-white">Material &amp; Acoustic Audit</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Every surface calibrated for calm, proportion, and permanence.
                </p>
              </div>
              <span className="text-xs text-zinc-500 shrink-0">01</span>
            </div>
          </motion.div>

          {/* Card 2: Curved Spatial Daylight & Progress Telemetry */}
          <motion.div
            {...cardMotion(0.1)}
            className="group relative rounded-3xl bg-[#0D0D0F] border border-white/[0.08] p-7 sm:p-9 min-h-[340px] flex flex-col justify-between overflow-hidden"
          >
            <div className="relative rounded-2xl bg-[#141417] border border-white/10 p-5 sm:p-6 my-auto">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-lg sm:text-xl font-semibold text-white">18.4k sq ft</p>
                  <p className="text-xs text-zinc-400">Active studio commissions</p>
                </div>
                <span className="rounded-full bg-white text-[#070708] px-3 py-1 text-[11px] font-semibold shadow">
                  +42% Daylight
                </span>
              </div>

              {/* Clean SVG Spatial Performance Curve */}
              <div className="relative h-28 w-full">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 110"
                  className="w-full h-full overflow-visible"
                >
                  <defs>
                    <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 92 C 55 88, 90 50, 145 58 C 200 66, 245 36, 360 14 L 360 110 L 0 110 Z"
                    fill="url(#curveFill)"
                  />
                  <path
                    d="M0 92 C 55 88, 90 50, 145 58 C 200 66, 245 36, 360 14"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="145" cy="58" r="4" fill="#FFFFFF" />
                  <circle cx="360" cy="14" r="4.5" fill="#FFFFFF" />
                </svg>

                <span className="absolute left-4 bottom-2 rounded-full bg-[#1C1C20] border border-white/15 px-2.5 py-1 text-[10px] text-zinc-300">
                  -22% Thermal Loss
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-medium text-white">Spatial Light Simulation</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Solar path modeling and thermal efficiency built into every blueprint.
                </p>
              </div>
              <span className="text-xs text-zinc-500 shrink-0">02</span>
            </div>
          </motion.div>

          {/* Card 3: Ribbed Card with Interactive 3D Studio CTA & Cursor */}
          <motion.div
            {...cardMotion(0.15)}
            className="group relative rounded-3xl bg-[#0D0D0F] bg-fluted-dark border border-white/[0.08] p-7 sm:p-9 min-h-[340px] flex flex-col justify-between overflow-hidden"
          >
            <div className="my-auto py-6 flex flex-col items-center justify-center text-center">
              <a
                href="#hero"
                className="relative inline-flex items-center gap-2.5 rounded-full bg-[#18181B] border border-white/20 px-6 py-2.5 text-xs font-medium text-white shadow-[0_0_30px_rgba(255,255,255,0.08)] hover:bg-white hover:text-[#070708] transition-all duration-300 mb-6"
              >
                <span>Interact with 3D</span>
                {/* Subtle pointer cursor icon matching inspiration card */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-4 h-4 translate-y-1 text-white group-hover:translate-x-0.5 transition-transform"
                  fill="currentColor"
                >
                  <path d="M5 3l14 9-6.2 1.6L10.4 20 5 3z" />
                </svg>
              </a>

              <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                Spline <span className="font-light text-zinc-400">3D</span>
              </p>
              <p className="text-sm text-zinc-400 mt-2">
                Live Architectural Walkthroughs
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-medium text-white">Interactive Spatial Twin</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Orbit, inspect lighting, and review spatial geometry in real time.
                </p>
              </div>
              <span className="text-xs text-zinc-500 shrink-0">03</span>
            </div>
          </motion.div>

          {/* Card 4: Tilted Floating White Typology Pills */}
          <motion.div
            {...cardMotion(0.2)}
            className="group relative rounded-3xl bg-[#0D0D0F] border border-white/[0.08] p-7 sm:p-9 min-h-[340px] flex flex-col justify-between overflow-hidden"
          >
            <div className="my-auto py-4 flex flex-col items-center justify-center gap-4">
              {TYPOLOGY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className={`w-full max-w-[280px] rounded-2xl bg-white text-[#070708] px-5 py-3.5 shadow-[0_14px_35px_rgba(0,0,0,0.55)] flex items-center justify-between transform transition-transform duration-500 ${card.rotate} ${card.offset} group-hover:rotate-0 group-hover:translate-x-0`}
                >
                  <span className="text-xs sm:text-sm font-semibold tracking-tight">
                    {card.title}
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500">
                    {card.count}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-medium text-white">Multi-Discipline Typologies</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Residences, private clubs, and sculptural hospitality suites.
                </p>
              </div>
              <span className="text-xs text-zinc-500 shrink-0">04</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
