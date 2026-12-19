import {
  Factory,
  ShieldCheck,
  FileDown,
  Headphones,
  Building2,
  Milestone,
} from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

const journeySteps = [
  {
    step: '01',
    title: '2016 – Foundation',
    description: 'KMS Industries established in Coimbatore.',
  },
  {
    step: '02',
    title: 'Business Expansion',
    description: 'Expanded machinery manufacturing and product range.',
  },
  {
    step: '03',
    title: 'Today – Growing Stronger',
    description:
      'Serving customers through multiple showrooms and a wide product portfolio.',
  },
];

const expertisePillars = [
  {
    number: '01',
    title: 'Manufacturing Excellence',
    description:
      'Manufacturing process, factory infrastructure, and precision machinery production.',
    icon: Factory,
  },
  {
    number: '02',
    title: 'Quality Assurance',
    description:
      'Food-grade raw materials, quality testing, safety, and manufacturing standards.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Download Catalogue',
    description:
      'Complete PDF E-Catalogue with our full range of kitchen and food processing machinery.',
    icon: FileDown,
    action: {
      label: 'Download PDF Catalogue',
      href: '/KMS-E-Catalogue.pdf',
      download: 'KMS-Industries-E-Catalogue.pdf',
    },
  },
  {
    number: '04',
    title: 'Customer Support',
    description:
      'Technical assistance, product enquiries, and reliable service information.',
    icon: Headphones,
    action: {
      label: 'Get Technical Support',
      href: getWhatsAppUrl('Technical Support & Machinery Enquiry'),
      external: true,
    },
  },
  {
    number: '05',
    title: 'Our Installations',
    description:
      'Commercial machinery installations and completed projects across hotels, bakeries, and mills.',
    icon: Building2,
  },
];

export default function JourneyAndExpertiseSection() {
  return (
    <section
      id="journey"
      className="bg-white py-16 sm:py-20 border-b border-[#D4A84B]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Our Journey */}
        <div>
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
                key={item.step}
                className="relative rounded-2xl border border-[#D4A84B]/35 bg-[#F7F9F8] p-6 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#123D2B] font-heading text-sm font-bold text-[#D4A84B] border border-[#D4A84B]/40">
                  {item.step}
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

        {/* Our Manufacturing Expertise (01 - 05) */}
        <div>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#008FA8]">
              Our Manufacturing Expertise
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-[#123D2B]">
              Built for Performance &amp; Trust
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#D4A84B] to-[#008FA8]" />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {expertisePillars.map(({ number, title, description, icon: Icon, action }) => (
              <div
                key={number}
                className="group flex flex-col justify-between rounded-2xl border border-[#D4A84B]/35 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#008FA8]/60 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D2B] text-[#D4A84B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-heading text-2xl font-extrabold text-[#D4A84B]/50 group-hover:text-[#D4A84B] transition-colors">
                      {number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#123D2B]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#202C29]/80">
                    {description}
                  </p>
                </div>

                {action && (
                  <a
                    href={action.href}
                    download={action.download}
                    target={action.external ? '_blank' : undefined}
                    rel={action.external ? 'noopener noreferrer' : undefined}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#176343] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#123D2B] border border-[#D4A84B]/40"
                  >
                    {action.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
