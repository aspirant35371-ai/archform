import { motion, useReducedMotion } from 'framer-motion';

const PARTNERS = [
  { name: 'Architectural Digest', mark: 'AD' },
  { name: 'Wallpaper*', mark: 'W*' },
  { name: 'Dezeen', mark: 'DZ' },
  { name: 'Minotti', mark: 'MN' },
  { name: 'B&B Italia', mark: 'BB' },
  { name: 'Flos Studio', mark: 'FL' },
];

export default function PartnerStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Featured Publications and Material Partners"
      className="relative bg-[#070708] border-y border-white/[0.06] py-10 px-6 sm:px-10 lg:px-12"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
        className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center"
      >
        {PARTNERS.map((partner) => (
          <div
            key={partner.name}
            className="flex items-center gap-2.5 text-zinc-500 hover:text-zinc-200 transition-colors duration-300 select-none"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white/[0.05] border border-white/10 text-[10px] font-semibold tracking-tighter text-zinc-300">
              {partner.mark}
            </span>
            <span className="text-sm font-medium tracking-tight">{partner.name}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
