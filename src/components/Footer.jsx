export default function Footer() {
  return (
    <footer className="bg-[#070708] border-t border-white/[0.08] pt-16 pb-8 px-6 sm:px-10 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Multi-Column Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14">
          <div className="md:col-span-5 space-y-5">
            <a href="#hero" className="inline-flex items-center gap-2 text-white">
              <span className="font-semibold text-base tracking-tight">
                ARCHE<span className="font-light text-zinc-400">form.design</span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-xs leading-relaxed">
              Modern interior architecture, bespoke materiality, and 3D spatial environments. New York &bull; London.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#070708] px-5 py-2.5 text-xs font-medium hover:bg-zinc-200 transition-colors"
            >
              <span>Book Consultation</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div>
              <h3 className="font-medium text-white mb-4">Navigation</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <a href="#capabilities" className="hover:text-white transition-colors">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#achievements" className="hover:text-white transition-colors">
                    Achievements
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-white mb-4">Studios</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>142 Mercer St, New York</li>
                <li>28 Clerkenwell Rd, London</li>
                <li>18 Rue de Turenne, Paris</li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-white mb-4">Social Media</h3>
              <ul className="space-y-2.5 text-zinc-400">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-white transition-colors"
                  >
                    Pinterest
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Outlined Display Wordmark matching inspiration footer */}
        <div
          aria-hidden="true"
          className="border-t border-white/[0.06] pt-8 pb-4 select-none text-center"
        >
          <p className="font-semibold tracking-[-0.04em] leading-[0.88] text-[15vw] sm:text-[13vw] xl:text-[175px] whitespace-nowrap">
            <span className="text-zinc-200/85">ARCHE</span>
            <span className="wordmark-outline font-normal">form</span>
          </p>
        </div>

        <p className="text-[11px] text-zinc-500 text-center pt-2">
          &copy; {new Date().getFullYear()} ARCHEform Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
