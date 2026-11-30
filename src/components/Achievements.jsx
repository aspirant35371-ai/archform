import { motion, useReducedMotion } from 'framer-motion';

const METRICS = [
  { value: '140+', label: 'Completed Spaces' },
  { value: '98%', label: 'Client Retention' },
  { value: '12+', label: 'Design Awards' },
  { value: '4.2M', label: 'Sq. Ft. Crafted' },
  { value: '24', label: 'Artisan Guilds' },
  { value: '100%', label: 'Turnkey Delivery' },
];

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative bg-[#070708] py-16 sm:py-24 px-6 sm:px-10 lg:px-12"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.7 }}
        className="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-[#0D0D0F] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
      >
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#161619] border border-white/10 px-3.5 py-1 text-[11px] font-medium text-zinc-300 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            Our Achievements
          </span>

          <h2
            id="achievements-heading"
            className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-silver-gradient mb-5"
          >
            Proven Design Results You Can Trust
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md mb-8">
            From private penthouses to flagship cultural salons, we have shaped landmark interiors across New York, London, Paris, and Kyoto.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-5 py-2.5 text-xs font-medium text-white hover:bg-white hover:text-[#070708] transition-colors"
          >
            <span>Commission a Space</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {/* Right Diagonal Angled KPI Tiles */}
        <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center p-6 sm:p-10 overflow-hidden">
          {/* Subtle radial glow behind angled cards */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 60% 50%, rgba(255,255,255,0.06) 0%, transparent 68%)',
            }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 transform -rotate-12 sm:-rotate-[18deg] scale-95 sm:scale-105">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="relative w-36 sm:w-40 h-36 sm:h-40 rounded-2xl bg-gradient-to-br from-[#18181B] to-[#0E0E10] border border-white/10 p-4 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
              >
                <div className="flex justify-end">
                  <span
                    aria-hidden="true"
                    className="w-6 h-6 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center text-[10px] text-zinc-300"
                  >
                    &#8599;
                  </span>
                </div>

                <div>
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {metric.value}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-1">{metric.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
