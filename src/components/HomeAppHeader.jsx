import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileDown,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import kmsLogo from '../assets/kms-logo.jpg';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function HomeAppHeader({ searchQuery, onSearchChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative bg-[#F7F9F8] pb-8">
      {/* Curved Deep Forest Green Header */}
      <div className="rounded-b-[32px] bg-[#103727] px-4 pt-4 pb-12 text-white shadow-md sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#103727] shadow-xs transition-transform active:scale-95 cursor-pointer"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link
              to="/"
              className="flex items-center rounded-xl bg-white px-3 py-1 shadow-xs"
            >
              <img
                src={kmsLogo}
                alt="KMS Industries"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0D3325] text-white transition-colors hover:border-[#D4A84B]"
              aria-label="WhatsApp Enquiry"
            >
              <MessageCircle className="h-5 w-5 text-[#D4A84B]" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#D4A84B]" />
            </a>
          </div>

          {/* Quick Dropdown Menu */}
          {menuOpen && (
            <div className="mt-4 rounded-2xl border border-[#D4A84B]/35 bg-[#0D3325] p-3 space-y-1.5 text-sm">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3.5 py-2 font-medium text-white hover:bg-[#176343]"
              >
                Home
              </Link>
              <Link
                to="/catalogue"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3.5 py-2 font-medium text-white hover:bg-[#176343]"
              >
                Full Catalogue
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3.5 py-2 font-medium text-white hover:bg-[#176343]"
              >
                Contact Us
              </Link>
              <a
                href="/KMS-E-Catalogue.pdf"
                download="KMS-Industries-E-Catalogue.pdf"
                className="flex items-center gap-2 rounded-xl px-3.5 py-2 font-medium text-[#D4A84B] hover:bg-[#176343]"
              >
                <FileDown className="h-4 w-4" />
                Download PDF Catalogue
              </a>
            </div>
          )}

          {/* Location + Headline */}
          <div className="mt-7 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/85">
              <MapPin className="h-4 w-4 text-[#D4A84B]" />
              <span>Coimbatore, Tamil Nadu</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold leading-snug tracking-tight text-white">
              KMS Food Processing &amp; Kitchen Machinery
            </h1>
          </div>
        </div>
      </div>

      {/* Floating Search Bar overlapping curved bottom */}
      <div className="mx-auto -mt-7 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5 rounded-full border border-[#103727]/10 bg-white p-2 pl-5 shadow-[0_10px_28px_rgba(16,55,39,0.14)]">
          <Search className="h-5 w-5 shrink-0 text-[#202C29]/45" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search for machinery..."
            className="w-full bg-transparent text-sm sm:text-base text-[#202C29] placeholder:text-[#202C29]/45 outline-none"
          />
          <Link
            to="/catalogue"
            aria-label="Open full catalogue"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#103727] text-[#D4A84B] transition-colors hover:bg-[#176343]"
          >
            <SlidersHorizontal className="h-4.5 w-4.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
