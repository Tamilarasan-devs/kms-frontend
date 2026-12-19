import { useState } from 'react';
import HomeAppHeader from '../components/HomeAppHeader';
import ProductListing from '../components/ProductListing';
import Footer from '../components/Footer';
import MobileBottomBar from '../components/MobileBottomBar';
import proprietorImg from '../assets/proprietor-kannan.jpg';

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] pb-24 md:pb-0">
      <HomeAppHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 space-y-6">
        <ProductListing previewMode searchQuery={searchQuery} />

        {/* Compact About & Managing Proprietor Card */}
        <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-[#103727]/10 bg-white p-4 sm:p-5 shadow-xs">
            <img
              src={proprietorImg}
              alt="Mrs. Sunitha Kannan — Managing Proprietor"
              className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top border-2 border-[#D4A84B]"
            />
            <div className="text-center sm:text-left">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008FA8]">
                Managing Proprietor • Mrs. Sunitha Kannan
              </span>
              <h2 className="font-heading text-base font-bold text-[#103727]">
                Modern Kovai Machine Store (Est. 2016)
              </h2>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#202C29]/75">
                Coimbatore-based manufacturer of reliable, efficient, and
                durable kitchen &amp; food processing machinery serving
                customers across multiple showrooms.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}
