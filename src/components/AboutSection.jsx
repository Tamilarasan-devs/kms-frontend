import { Award, Lightbulb, ShieldCheck } from 'lucide-react';

const highlights = [
  {
    title: 'Quality',
    description:
      'Precision-built stainless steel and food-grade machinery engineered for consistent, hygienic output.',
    icon: Award,
  },
  {
    title: 'Innovation',
    description:
      'Modern compact designs that boost processing efficiency, safety, and ease of maintenance.',
    icon: Lightbulb,
  },
  {
    title: 'Reliability',
    description:
      'Heavy-duty motors and durable components backed by dependable Coimbatore service support.',
    icon: ShieldCheck,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-white py-14 sm:py-20 border-b border-[#D4A84B]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A84B]/50 bg-[#F7F9F8] px-4 py-1 text-xs font-semibold tracking-widest uppercase text-[#176343]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4A84B]" />
            Established 2016 • Coimbatore
          </div>
          <h2 className="mt-4 font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#123D2B]">
            About Us
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#D4A84B] to-[#008FA8]" />
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#202C29]/85">
            Established in 2016, Modern Kovai Machine Store is a Coimbatore-based
            manufacturer and supplier of high-quality kitchen equipment. We
            specialize in manufacturing reliable, efficient and durable
            machinery designed to meet diverse customer requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {highlights.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-[#D4A84B]/30 bg-[#F7F9F8]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#D4A84B]/70 hover:shadow-lg"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#123D2B] via-[#D4A84B] to-[#008FA8] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-gradient-to-br from-[#123D2B] to-[#176343] text-[#D4A84B] shadow-sm border border-[#D4A84B]/40 transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-[#123D2B]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#202C29]/80">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
