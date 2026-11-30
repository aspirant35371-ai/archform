import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  budget: '',
  message: '',
};

const PROJECT_TYPES = [
  'Private Residential',
  'Commercial & Flagship',
  'Boutique Hospitality',
  '3D Spatial Planning',
];

const BUDGET_TIERS = [
  'Concept ($4,500 / room)',
  'Signature ($18,000 / residence)',
  'Estate ($42,000+ / turnkey)',
  'Custom Scope',
];

export default function Contact({ selectedPackage = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!selectedPackage) return;
    const match = BUDGET_TIERS.find((tier) =>
      tier.toLowerCase().startsWith(selectedPackage.toLowerCase())
    );
    if (match) {
      setFormData((prev) => ({ ...prev, budget: match }));
      setSubmitted(false);
    }
  }, [selectedPackage]);

  function validate(values) {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.phone.trim()) {
      nextErrors.phone = 'Please provide a phone number.';
    } else if (values.phone.replace(/[^\d]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!values.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }

    if (!values.budget) {
      nextErrors.budget = 'Please select a package or budget range.';
    }

    if (!values.message.trim() || values.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief overview (at least 15 characters).';
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  }

  const fieldClass =
    'w-full rounded-xl bg-[#131316] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-white/50 transition-colors';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#070708] py-20 sm:py-28 px-6 sm:px-10 lg:px-12"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
        className="max-w-7xl mx-auto rounded-3xl bg-[#0D0D0F] border border-white/10 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
      >
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#161619] border border-white/10 px-3.5 py-1 text-[11px] font-medium text-zinc-300 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            Private Consultation
          </span>

          <h2
            id="contact-heading"
            className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-silver-gradient mb-5"
          >
            Start Your Spatial Transformation
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
            Share your floorplan scope and design aspirations. Our studio directors meet privately in New York, London, and via live 3D session.
          </p>

          <div className="space-y-4 pt-6 border-t border-white/10 text-xs text-zinc-400">
            <div>
              <span className="block text-zinc-500 mb-1">Direct Studio Desk</span>
              <a href="mailto:studio@archeform.design" className="text-sm text-white hover:underline">
                studio@archeform.design
              </a>
            </div>
            <div>
              <span className="block text-zinc-500 mb-1">Private Line</span>
              <a href="tel:+12125550194" className="text-sm text-white hover:underline">
                +1 (212) 555-0194
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-2xl bg-[#131316] border border-white/15 p-8 sm:p-12 text-center">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#070708] text-sm font-semibold mb-4">
                &#10003;
              </span>
              <h3 className="text-2xl font-semibold text-white mb-2">
                Inquiry received, {formData.name}.
              </h3>
              <p className="text-sm text-zinc-400 max-w-md mx-auto mb-6">
                Thank you for sharing your brief. A studio partner will reach out within two business days to schedule your consultation.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-full bg-white/10 border border-white/15 px-6 py-2.5 text-xs font-medium text-white hover:bg-white hover:text-[#070708] transition-colors"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-zinc-400 mb-2">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Eleanor Vance"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={fieldClass}
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 text-xs text-zinc-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs text-zinc-400 mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="eleanor@residence.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={fieldClass}
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 text-xs text-zinc-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-phone" className="block text-xs text-zinc-400 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (212) 555-0148"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={fieldClass}
                  />
                  {errors.phone && (
                    <p id="error-phone" role="alert" className="mt-1.5 text-xs text-zinc-300">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-type" className="block text-xs text-zinc-400 mb-2">
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? 'error-type' : undefined}
                    className={fieldClass}
                  >
                    <option value="">Select project type</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p id="error-type" role="alert" className="mt-1.5 text-xs text-zinc-300">
                      {errors.projectType}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-budget" className="block text-xs text-zinc-400 mb-2">
                  Package / Budget Range
                </label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby={errors.budget ? 'error-budget' : undefined}
                  className={fieldClass}
                >
                  <option value="">Select package or budget</option>
                  {BUDGET_TIERS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p id="error-budget" role="alert" className="mt-1.5 text-xs text-zinc-300">
                    {errors.budget}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-zinc-400 mb-2">
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your space, city, and timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={fieldClass}
                />
                {errors.message && (
                  <p id="error-message" role="alert" className="mt-1.5 text-xs text-zinc-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#070708] px-8 py-3.5 text-xs sm:text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                <span>Request Consultation</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
