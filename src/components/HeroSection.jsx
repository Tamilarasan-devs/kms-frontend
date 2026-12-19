import { ArrowRight, BookOpen, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react';
import heroMachinery from '../assets/hero-machinery.jpg';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#0D2E20] via-[#123D2B] to-[#007B91] text-white"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 -right-28 h-[420px] w-[420px] rounded-full bg-[#16A9C7]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-[#D4A84B]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16 sm:pb-28 lg:px-8 lg:pt-20 lg:pb-36">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4A84B]/55 bg-[#0D2E20]/70 px-4 py-1.5 backdrop-blur-sm shadow-xs">
              <BookOpen className="h-3.5 w-3.5 text-[#D4A84B]" />
              <span className="font-heading text-xs font-bold tracking-widest uppercase text-[#D4A84B]">
                KMS INDUSTRIES
              </span>
              <span className="text-white/40">•</span>
              <span className="text-xs font-medium tracking-wider uppercase text-white/90">
                Modern Kovai Machine Store
              </span>
            </div>

            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#D4A84B]">
              Quality • Innovation • Reliability
            </p>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.12] tracking-tight text-white">
              Your Trusted Partner in{' '}
              <span className="bg-gradient-to-r from-[#D4A84B] via-[#f1cc78] to-[#D4A84B] bg-clip-text text-transparent">
                Kitchen Equipment
              </span>{' '}
              Manufacturing
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/85">
              Manufacturers and suppliers of agro food processing, hotel,
              catering, bakery, rice mill and flour mill machinery.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#products"
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D4A84B] to-[#e4bc63] px-7 py-3.5 text-sm font-bold text-[#123D2B] shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Explore Our Product Catalogue
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#D4A84B]/55 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4 text-[#D4A84B]" />
                Contact Us
              </a>
            </div>

            {/* Subtle E-Catalogue Trust Strip */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D4A84B]" />
                Coimbatore Manufacturer Since 2016
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#16A9C7]" />
                Commercial &amp; Industrial Grade
              </span>
            </div>
          </div>

          {/* Right Machinery Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg">
              {/* Decorative offset gold frame */}
              <div
                className="absolute -inset-3 rounded-3xl border border-[#D4A84B]/35 bg-gradient-to-br from-[#D4A84B]/10 to-transparent"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[#D4A84B]/70 bg-[#123D2B] shadow-2xl">
                <img
                  src={heroMachinery}
                  alt="KMS Industries commercial food processing machinery"
                  className="h-64 sm:h-80 lg:h-[390px] w-full object-cover object-center"
                />
                <div className="border-t border-[#D4A84B]/40 bg-[#0D2E20]/95 px-5 py-3.5 flex items-center justify-between">
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#D4A84B]">
                      Digital E-Catalogue
                    </p>
                    <p className="text-xs text-white/80">
                      Stainless Steel &amp; Heavy-Duty Machines
                    </p>
                  </div>
                  <span className="rounded-lg border border-[#D4A84B]/40 bg-[#176343]/60 px-2.5 py-1 text-[11px] font-bold text-[#D4A84B]">
                    EST. 2016
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Wave Bottom Divider with Gold Accent */}
      <div className="absolute bottom-0 left-0 right-0 leading-none">
        <svg
          viewBox="0 0 1440 110"
          className="h-14 sm:h-18 lg:h-24 w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,44 C340,115 740,0 1440,68 L1440,110 L0,110 Z"
            fill="#D4A84B"
            fillOpacity="0.5"
          />
          <path
            d="M0,56 C360,120 760,12 1440,76 L1440,110 L0,110 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
