import { Award, Quote } from 'lucide-react';
import proprietorImg from '../assets/proprietor-kannan.jpg';

export default function ProprietorSection() {
  return (
    <section className="bg-[#F7F9F8] py-14 sm:py-18 border-b border-[#D4A84B]/20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#D4A84B]/45 bg-white shadow-md">
          <div className="grid items-center md:grid-cols-12">
            {/* Photo */}
            <div className="md:col-span-5 bg-gradient-to-br from-[#123D2B] via-[#176343] to-[#0E3122] p-6 sm:p-8 flex flex-col items-center justify-center">
              <div className="relative w-60 sm:w-64 overflow-hidden rounded-2xl border-2 border-[#D4A84B] bg-[#0D2E20] shadow-xl">
                <img
                  src={proprietorImg}
                  alt="Mrs. S. Kannan — Managing Proprietor, KMS Industries"
                  className="h-72 sm:h-80 w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="font-heading text-lg font-bold text-white">
                  Mrs. S. Kannan
                </p>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A84B]">
                  Managing Proprietor
                </p>
              </div>
            </div>

            {/* Introduction */}
            <div className="md:col-span-7 p-6 sm:p-10 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A84B]/50 bg-[#F7F9F8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#176343]">
                <Award className="h-3.5 w-3.5 text-[#D4A84B]" />
                Leadership &amp; Vision
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#123D2B]">
                Managing Proprietor – Mrs. S. Kannan
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#202C29]/85">
                Under the dedicated leadership of{' '}
                <strong className="text-[#123D2B]">Mrs. S. Kannan</strong>,
                KMS Industries &amp; Modern Kovai Machine Store has grown since
                2016 into a trusted Coimbatore manufacturer of commercial
                kitchen, hotel catering, and agro food processing machinery.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#202C29]/85">
                Her commitment to precision engineering, durable stainless steel
                craftsmanship, and responsive after-sales support continues to
                empower hotels, bakeries, food entrepreneurs, and agro mills
                across India.
              </p>

              <div className="rounded-xl border-l-4 border-[#D4A84B] bg-[#F7F9F8] p-4 flex items-start gap-3">
                <Quote className="h-5 w-5 shrink-0 text-[#D4A84B] mt-0.5" />
                <p className="text-xs sm:text-sm italic text-[#123D2B]/90">
                  “Our focus is simple — deliver reliable, food-grade machinery
                  built to perform day after day for every kitchen and mill we
                  serve.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
