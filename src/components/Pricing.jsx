import { motion, useReducedMotion } from 'framer-motion';

const TIERS = [
  {
    name: 'Concept',
    badge: 'Single Space',
    price: '$4,500',
    cadence: '/ room',
    description: 'Architectural direction and mood curation for a focused room transformation.',
    features: [
      'Spatial layout & circulation plan',
      'Curated stone, timber & fabric box',
      'Lighting & furniture specification list',
      '2 high-resolution 3D spatial views',
    ],
    cta: 'Select Concept',
    featured: false,
  },
  {
    name: 'Signature',
    badge: 'Most Popular',
    price: '$18,000',
    cadence: '/ residence',
    description: 'Comprehensive multi-room interior architecture with live 3D walkthroughs.',
    features: [
      'Full-residence architectural drawings',
      'Interactive Spline 3D spatial twin',
      'Custom millwork & brassware detailing',
      'Dedicated contractor coordination',
    ],
    cta: 'Start Signature',
    featured: true,
  },
  {
    name: 'Estate',
    badge: 'Turnkey',
    price: '$42,000+',
    cadence: '/ full commission',
    description: 'End-to-end white-glove execution for estates, penthouses, and hospitality.',
    features: [
      'Everything in Signature, plus global sourcing',
      'Artisanal furniture commissioning',
      'Gallery & collectible art curation',
      'On-site installation & styling direction',
    ],
    cta: 'Inquire Estate',
    featured: false,
  },
];

export default function Pricing({ onSelectPackage }) {
  const prefersReducedMotion = useReducedMotion();

  function handleSelect(tierName) {
    if (onSelectPackage) {
      onSelectPackage(tierName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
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
            Pricing
          </span>

          <h2
            id="pricing-heading"
            className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-silver-gradient mb-4"
          >
            Flexible Packages for Every Space
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Transparent studio retainers tailored to your architectural footprint—from single-room transformations to full turnkey estates.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {TIERS.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                delay: prefersReducedMotion ? 0 : index * 0.08,
              }}
              className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between border transition-transform duration-300 hover:-translate-y-1 ${
                tier.featured
                  ? 'bg-white text-[#070708] border-white shadow-[0_24px_60px_rgba(255,255,255,0.1)]'
                  : 'bg-[#0D0D0F] text-[#F5F5F7] border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium ${
                      tier.featured
                        ? 'bg-[#070708]/10 text-[#070708]'
                        : 'bg-white/[0.06] border border-white/10 text-zinc-300'
                    }`}
                  >
                    {tier.name}
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      tier.featured ? 'text-zinc-600' : 'text-zinc-500'
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <div className="flex items-baseline gap-1.5 mb-3">
                  <span className="text-4xl sm:text-5xl font-semibold tracking-tight">
                    {tier.price}
                  </span>
                  <span
                    className={`text-xs ${
                      tier.featured ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {tier.cadence}
                  </span>
                </div>

                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-7 pb-7 border-b ${
                    tier.featured
                      ? 'text-zinc-600 border-black/10'
                      : 'text-zinc-400 border-white/10'
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="space-y-3.5 mb-9">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-xs sm:text-sm">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] shrink-0 ${
                          tier.featured
                            ? 'bg-[#070708] text-white'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        &#10003;
                      </span>
                      <span className={tier.featured ? 'text-zinc-800' : 'text-zinc-300'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelect(tier.name)}
                className={`w-full rounded-full py-3.5 px-6 text-xs sm:text-sm font-medium transition-colors ${
                  tier.featured
                    ? 'bg-[#070708] text-white hover:bg-zinc-800'
                    : 'bg-white/10 border border-white/15 text-white hover:bg-white hover:text-[#070708]'
                }`}
              >
                {tier.cta} &rarr;
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
