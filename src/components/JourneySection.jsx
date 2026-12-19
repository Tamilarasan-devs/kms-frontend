import { Milestone } from 'lucide-react';

const journeySteps = [
  {
    number: '1',
    title: '2016 – Foundation',
    description: 'KMS Industries established in Coimbatore.',
  },
  {
    number: '2',
    title: 'Business Expansion',
    description: 'Expanded machinery manufacturing and product range.',
  },
  {
    number: '3',
    title: 'Today – Growing Stronger',
    description:
      'Serving customers through multiple showrooms and a wide product portfolio.',
  },
];

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="bg-white py-14 sm:py-18 border-t border-[#D4A84B]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A84B]/50 bg-[#F7F9F8] px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#176343]">
            <Milestone className="h-3.5 w-3.5 text-[#D4A84B]" />
            Our Journey
          </div>
          <h2 className="mt-3 font-heading text-2xl sm:text-4xl font-bold text-[#123D2B]">
            Milestones of Growth
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#D4A84B] to-[#008FA8]" />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {journeySteps.map((item) => (
            <div
              key={item.number}
              className="relative rounded-2xl border border-[#D4A84B]/35 bg-[#F7F9F8] p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#123D2B] font-heading text-sm font-bold text-[#D4A84B] border border-[#D4A84B]/40">
                {item.number}
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#123D2B]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#202C29]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
