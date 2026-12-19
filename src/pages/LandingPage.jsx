import { useState } from 'react';
import { Award, MapPin, ShieldCheck } from 'lucide-react';
import HomeAppHeader from '../components/HomeAppHeader';
import ProductListing from '../components/ProductListing';
import Footer from '../components/Footer';
import MobileBottomBar from '../components/MobileBottomBar';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import proprietorImg from '../assets/proprietor-kannan.jpg';

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] pb-24 md:pb-0">
      <HomeAppHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 space-y-8">
        <ProductListing previewMode searchQuery={searchQuery} />

        {/* Highlighted Managing Proprietor Showcase */}
        <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border-2 border-[#D4A84B]/60 bg-[#103727] text-white shadow-[0_16px_40px_rgba(16,55,39,0.18)]">
            <div className="grid items-center gap-6 p-5 sm:p-8 md:grid-cols-12 md:gap-8">
              {/* Prominent Portrait */}
              <div className="md:col-span-4 flex justify-center">
                <div className="w-full max-w-[260px] overflow-hidden rounded-2xl border-2 border-[#D4A84B] bg-[#0D3325] shadow-xl">
                  <img
                    src={proprietorImg}
                    alt="Mrs. Sunitha Kannan — Managing Proprietor"
                    className="h-72 sm:h-80 w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Highlighted Leadership & Company Info */}
              <div className="md:col-span-8 space-y-4 text-center md:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A84B]/60 bg-[#0D3325] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#D4A84B]">
                  <Award className="h-4 w-4" />
                  Managing Proprietor
                </div>

                <div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                    Mrs. Sunitha Kannan
                  </h2>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-[#D4A84B]">
                    KMS Industries &amp; Modern Kovai Machine Store
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-2xl">
                  Established in 2016, Modern Kovai Machine Store is a
                  Coimbatore-based manufacturer and supplier of high-quality
                  kitchen equipment. Under the leadership of Mrs. Sunitha Kannan,
                  we specialize in reliable, efficient, and durable machinery
                  serving customers across multiple showrooms.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2 text-xs sm:text-sm font-medium text-white/90">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0D3325] px-3.5 py-2">
                    <ShieldCheck className="h-4 w-4 text-[#D4A84B]" />
                    Quality • Innovation • Reliability
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0D3325] px-3.5 py-2">
                    <MapPin className="h-4 w-4 text-[#D4A84B]" />
                    Coimbatore • Est. 2016
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
