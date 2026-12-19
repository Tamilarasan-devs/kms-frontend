import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
  Clock,
  Building2,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileBottomBar from '../components/MobileBottomBar';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    machine: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      'Hello KMS Industries, I have an enquiry:',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.machine.trim() ? `Machine / Product: ${form.machine.trim()}` : null,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/919597872888?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] pb-20 md:pb-0">
      <Navbar />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="relative overflow-hidden bg-[#103727] py-12 sm:py-16 text-white border-b-2 border-[#D4A84B]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block rounded-full border border-[#D4A84B]/55 bg-[#0D2E20]/70 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#D4A84B]">
              Get in Touch
            </span>
            <h1 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-white">
              Contact KMS Industries
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-white/85">
              Reach out to our Coimbatore team for machinery pricing, technical
              specifications, custom capacity requirements, and showroom visits.
            </p>
          </div>
        </section>

        {/* Contact Info + Enquiry Form */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#D4A84B]/35 bg-white p-6 shadow-xs">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#123D2B] text-[#D4A84B]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-heading text-base font-bold text-[#123D2B]">
                      KMS Industries &amp; Kovai Machine Stores
                    </h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#008FA8]">
                      Manufacturer &amp; Supplier Since 2016
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D4A84B]/35 bg-white p-6 shadow-xs space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F9F8] text-[#176343] border border-[#D4A84B]/35">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#123D2B]">
                      Factory &amp; Office Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#202C29]/80">
                      SF No.514, Palani Andavar Nagar,
                      <br />
                      Ranga Layout II, Nallampalayam,
                      <br />
                      Coimbatore – 641006, Tamil Nadu, India.
                    </p>
                    <a
                      href="https://share.google/vQcMUHcIRpK4CDUFl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block text-xs font-semibold text-[#008FA8] hover:underline"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-gray-100">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F9F8] text-[#176343] border border-[#D4A84B]/35">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#123D2B]">
                      Phone Numbers
                    </h3>
                    <div className="mt-1 space-y-1 text-sm">
                      <a
                        href="tel:+919597872888"
                        className="block font-medium text-[#202C29] hover:text-[#008FA8]"
                      >
                        +91 95978 72888
                      </a>
                      <a
                        href="tel:+919894218517"
                        className="block font-medium text-[#202C29] hover:text-[#008FA8]"
                      >
                        +91 98942 18517
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-gray-100">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F9F8] text-[#176343] border border-[#D4A84B]/35">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#123D2B]">
                      Email Address
                    </h3>
                    <a
                      href="mailto:kmsindustries888@gmail.com"
                      className="mt-1 block text-sm font-medium text-[#008FA8] hover:underline break-all"
                    >
                      kmsindustries888@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-gray-100">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F9F8] text-[#176343] border border-[#D4A84B]/35">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#123D2B]">
                      Business Hours
                    </h3>
                    <p className="mt-1 text-sm text-[#202C29]/80">
                      Monday – Saturday: 9:30 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#103727] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#176343] border border-[#D4A84B]/50"
              >
                <MessageCircle className="h-5 w-5 text-[#D4A84B]" />
                Direct WhatsApp Enquiry
              </a>
            </div>

            {/* Right Quick Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#D4A84B]/40 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#123D2B]">
                  Send a Machinery Enquiry
                </h2>
                <p className="mt-1.5 text-sm text-[#202C29]/75">
                  Fill in your details below to send an instant enquiry to our
                  sales team on WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#202C29]"
                      >
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Enter your name"
                        className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#202C29]"
                      >
                        Phone / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-machine"
                      className="block text-sm font-semibold text-[#202C29]"
                    >
                      Machine / Product Interested In
                    </label>
                    <input
                      id="contact-machine"
                      type="text"
                      value={form.machine}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, machine: e.target.value }))
                      }
                      placeholder="e.g. S.S Pulverizer, Tilting Wet Grinder"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#202C29]"
                    >
                      Message / Capacity Requirement
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Share your required capacity, motor power, or delivery location..."
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#103727] px-7 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#176343] border border-[#D4A84B]/50 cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#D4A84B]" />
                    Send Enquiry via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Branches & Showrooms */}
          <div className="mt-12">
            <div className="mb-6 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#008FA8]">
                Our Branches &amp; Showrooms
              </span>
              <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-[#103727]">
                Coimbatore • Chennai • Kerala
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Main Branch / Head Office */}
              <div className="rounded-2xl border-2 border-[#D4A84B]/70 bg-[#103727] p-5 text-white shadow-sm">
                <span className="inline-block rounded-full bg-[#D4A84B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#103727]">
                  Main Branch • Head Office
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-white">
                  Gandhipuram / Avinashi Road, Coimbatore
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80">
                  No.6, 813 UMS Building, Old Post Office Road, Avinashi Road,
                  Coimbatore – 641018, Tamil Nadu.
                </p>
                <div className="mt-3 pt-3 border-t border-white/15 space-y-1 text-xs">
                  <a
                    href="tel:+917845146401"
                    className="block font-semibold text-[#D4A84B] hover:underline"
                  >
                    +91 78451 46401
                  </a>
                  <a
                    href="tel:+919894710152"
                    className="block font-semibold text-[#D4A84B] hover:underline"
                  >
                    +91 98947 10152
                  </a>
                </div>
              </div>

              {/* Chennai Showroom */}
              <div className="rounded-2xl border border-[#103727]/12 bg-white p-5 shadow-xs">
                <span className="inline-block rounded-full bg-[#F7F9F8] border border-[#103727]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#008FA8]">
                  Chennai Showroom
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#103727]">
                  KMS Industries &amp; Kovai Machine Stores
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#202C29]/75">
                  Shop No. 52, GST Road, Pallavaram, Chennai – 600043, Tamil
                  Nadu.
                </p>
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-xs">
                  <a
                    href="tel:+919344124654"
                    className="block font-semibold text-[#103727] hover:text-[#008FA8]"
                  >
                    +91 93441 24654
                  </a>
                  <a
                    href="tel:+919597872888"
                    className="block font-semibold text-[#103727] hover:text-[#008FA8]"
                  >
                    +91 95978 72888
                  </a>
                </div>
              </div>

              {/* Kerala - Tirur */}
              <div className="rounded-2xl border border-[#103727]/12 bg-white p-5 shadow-xs">
                <span className="inline-block rounded-full bg-[#F7F9F8] border border-[#103727]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#008FA8]">
                  Kerala Showroom
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#103727]">
                  Modern Kovai Machine Stores (Tirur)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#202C29]/75">
                  5/249 E1, F1, J.K. Towers, Pookayil, Tirur, Malappuram Dist,
                  Kerala – 676107.
                </p>
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-xs">
                  <a
                    href="tel:+918139031018"
                    className="block font-semibold text-[#103727] hover:text-[#008FA8]"
                  >
                    +91 81390 31018
                  </a>
                  <a
                    href="tel:+918300113211"
                    className="block font-semibold text-[#103727] hover:text-[#008FA8]"
                  >
                    +91 83001 13211
                  </a>
                  <a
                    href="tel:+918300114611"
                    className="block font-semibold text-[#103727] hover:text-[#008FA8]"
                  >
                    +91 83001 14611
                  </a>
                </div>
              </div>

              {/* Kerala - Kannur */}
              <div className="rounded-2xl border border-[#103727]/12 bg-white p-5 shadow-xs">
                <span className="inline-block rounded-full bg-[#F7F9F8] border border-[#103727]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#008FA8]">
                  Kerala Showroom
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#103727]">
                  KMS Machine Stores (Kannur)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#202C29]/75">
                  No. VII/131/1, Apsara Arcade, Ramatheru, Podikkundu, Kannur,
                  Kerala – 670004.
                </p>
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-xs">
                  <a
                    href="tel:+919562505343"
                    className="block font-semibold text-[#103727] hover:text-[#008FA8]"
                  >
                    +91 95625 05343
                  </a>
                  <a
                    href="tel:+918075617922"
                    className="block font-semibold text-[#103727] hover:text-[#008FA8]"
                  >
                    +91 80756 17922
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Location Map */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#D4A84B]/40 bg-white shadow-xs">
            <iframe
              title="KMS Industries Coimbatore Location"
              src="https://www.google.com/maps?q=Nallampalayam,Coimbatore,Tamil+Nadu+641006&output=embed"
              className="h-72 sm:h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
