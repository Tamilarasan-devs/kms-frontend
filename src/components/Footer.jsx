import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0E3122] text-white">
      {/* Golden accent line */}
      <div className="h-1 w-full bg-[#D4A84B]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Logo dark />
            <p className="font-heading text-base font-semibold text-[#D4A84B]">
              KMS Industries &amp; Kovai Machine Stores
            </p>
            <p className="text-sm leading-relaxed text-white/80 max-w-md">
              Manufacturers and suppliers of agro food processing, hotel,
              catering, bakery, rice mill and flour mill machinery in
              Coimbatore since 2016.
            </p>
          </div>

          {/* Address */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#D4A84B]">
              Factory &amp; Main Branch
            </h3>
            <a
              href="https://share.google/vQcMUHcIRpK4CDUFl"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-xl border border-[#D4A84B]/20 bg-[#123D2B]/60 p-4 text-sm leading-relaxed text-white/85 transition-colors hover:border-[#D4A84B]/60 hover:text-white"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A84B]" />
              <div className="space-y-2">
                <p>
                  <strong className="text-[#D4A84B]">Factory:</strong> SF
                  No.514, Palani Andavar Nagar, Ranga Layout II, Nallampalayam,
                  Coimbatore – 641006.
                </p>
                <p>
                  <strong className="text-[#D4A84B]">Main Branch:</strong> No.6,
                  813 UMS Building, Old Post Office Rd, Avinashi Rd
                  (Gandhipuram), Coimbatore – 641018.
                </p>
                <p className="text-xs text-white/75">
                  Showrooms: Chennai (Pallavaram) • Kerala (Tirur &amp; Kannur)
                </p>
                <span className="inline-block text-xs font-semibold text-[#D4A84B] underline">
                  Open in Google Maps
                </span>
              </div>
            </a>
          </div>

          {/* Contact Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#D4A84B]">
              Contact Us
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href="tel:+919597872888"
                className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-[#D4A84B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4A84B]" />
                +91 95978 72888
              </a>
              <a
                href="tel:+919894218517"
                className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-[#D4A84B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4A84B]" />
                +91 98942 18517
              </a>
              <a
                href="mailto:kmsindustries888@gmail.com"
                className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-[#D4A84B] break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D4A84B]" />
                kmsindustries888@gmail.com
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#D4A84B]/60 bg-[#176343] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#008FA8]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4A84B]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#D4A84B]/25 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>
            &copy; {new Date().getFullYear()} KMS Industries &amp; Kovai Machine
            Stores. All rights reserved.
          </p>
          <p className="text-[#D4A84B]/90">Coimbatore, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
