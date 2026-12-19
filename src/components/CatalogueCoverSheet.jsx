import { Link } from 'react-router-dom';
import { ArrowRight, FileDown } from 'lucide-react';
import proprietorImg from '../assets/proprietor-kannan.jpg';

const journeySteps = [
  {
    step: '01',
    title: '2016 – Foundation',
    text: 'KMS Industries established in Coimbatore.',
  },
  {
    step: '02',
    title: 'Business Expansion',
    text: 'Expanded machinery manufacturing and product range.',
  },
  {
    step: '03',
    title: 'Today – Growing Stronger',
    text: 'Serving customers through multiple showrooms and a wide product portfolio.',
  },
];

export default function CatalogueCoverSheet() {
  return (
    <section className="bg-white border-b border-[#103727]/10">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Split Editorial Cover */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Brand Typography + About Us */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-8 bg-[#D4A84B]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#176343]">
                Quality • Innovation • Reliability
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-[#103727]">
              Your Trusted Partner in Kitchen Equipment Manufacturing
            </h1>

            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#008FA8]">
                About Us — Modern Kovai Machine Store
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#202C29]/80">
                Established in 2016, Modern Kovai Machine Store is a
                Coimbatore-based manufacturer and supplier of high-quality
                kitchen equipment. We specialize in manufacturing reliable,
                efficient and durable machinery designed to meet diverse
                customer requirements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/catalogue"
                className="inline-flex items-center gap-2 rounded-xl bg-[#103727] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#176343]"
              >
                Explore E-Catalogue
                <ArrowRight className="h-4 w-4 text-[#D4A84B]" />
              </Link>
              <a
                href="/KMS-E-Catalogue.pdf"
                download="KMS-Industries-E-Catalogue.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#103727]/20 bg-[#F7F9F8] px-5 py-3 text-sm font-semibold text-[#103727] transition-colors hover:border-[#D4A84B] hover:bg-white"
              >
                <FileDown className="h-4 w-4 text-[#008FA8]" />
                Download PDF
              </a>
            </div>
          </div>

          {/* Right: Minimal Executive Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl bg-[#103727] shadow-[0_24px_48px_rgba(16,55,39,0.16)]">
              <img
                src={proprietorImg}
                alt="Mrs. Sunitha Kannan — Managing Proprietor"
                className="h-80 sm:h-96 w-full object-cover object-top"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-[#D4A84B]/40 bg-[#103727]/90 px-4 py-3 backdrop-blur-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A84B]">
                  Managing Proprietor
                </p>
                <p className="font-heading text-base font-bold text-white">
                  Mrs. Sunitha Kannan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Typography-First Journey Strip */}
        <div className="mt-12 pt-10 border-t border-[#103727]/10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#176343] mb-6">
            Our Journey
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {journeySteps.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-[#D4A84B] pt-4"
              >
                <span className="font-heading text-xs font-bold tracking-widest text-[#D4A84B]">
                  {item.step}
                </span>
                <h2 className="mt-1 font-heading text-base font-bold text-[#103727]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#202C29]/75">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
