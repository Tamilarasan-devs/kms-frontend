import { Link, useLocation } from 'react-router-dom';
import { FileDown, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg border-b border-[#D4A84B]/30 shadow-xs">
      <div className="h-0.5 w-full bg-gradient-to-r from-[#123D2B] via-[#D4A84B] to-[#008FA8]" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label="KMS Industries E-Catalogue">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-[#D4A84B]/25 bg-[#F7F9F8]/80 px-2 py-1">
          <Link
            to="/"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              pathname === '/'
                ? 'bg-white text-[#123D2B] shadow-2xs font-semibold'
                : 'text-[#202C29] hover:bg-white hover:text-[#123D2B]'
            }`}
          >
            Home
          </Link>
          <Link
            to="/catalogue"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              pathname === '/catalogue'
                ? 'bg-white text-[#123D2B] shadow-2xs font-semibold'
                : 'text-[#202C29] hover:bg-white hover:text-[#123D2B]'
            }`}
          >
            Catalogue
          </Link>
          <Link
            to="/contact"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              pathname === '/contact'
                ? 'bg-white text-[#123D2B] shadow-2xs font-semibold'
                : 'text-[#202C29] hover:bg-white hover:text-[#123D2B]'
            }`}
          >
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="/KMS-E-Catalogue.pdf"
            download="KMS-Industries-E-Catalogue.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#123D2B]/25 bg-[#F7F9F8] px-4 py-2 text-xs sm:text-sm font-semibold text-[#123D2B] transition-colors hover:border-[#123D2B] hover:bg-white"
          >
            <FileDown className="h-4 w-4 text-[#008FA8]" />
            Download PDF
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#123D2B] to-[#176343] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 border border-[#D4A84B]/50"
          >
            <MessageCircle className="h-4 w-4 text-[#D4A84B]" />
            <span className="hidden xs:inline">WhatsApp</span> Enquiry
          </a>
        </div>
      </div>
    </header>
  );
}
