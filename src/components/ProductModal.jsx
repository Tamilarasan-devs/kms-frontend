import { useEffect } from 'react';
import {
  X,
  CheckCircle2,
  MessageCircle,
  Factory,
  Layers,
  Tag,
} from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4A84B]/60 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D4A84B]/35 bg-[#123D2B] px-5 py-4 text-white sm:px-6">
          <div>
            {product.category && (
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4A84B]">
                {product.category}
              </span>
            )}
            <h3
              id="modal-product-title"
              className="font-heading text-xl sm:text-2xl font-bold text-white"
            >
              {product.productName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Close product details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-12">
          {/* Image Stage */}
          <div className="md:col-span-5">
            <div className="flex h-64 sm:h-80 items-center justify-center rounded-2xl border border-[#D4A84B]/35 bg-gradient-to-b from-[#F7F9F8] to-white p-5 shadow-2xs">
              <img
                src={product.image?.url}
                alt={product.productName}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {product.modelNumber && (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4A84B]/45 bg-[#F7F9F8] px-3 py-1.5 text-xs font-semibold text-[#123D2B]">
                  <Tag className="h-3.5 w-3.5 text-[#D4A84B]" />
                  Model: {product.modelNumber}
                </div>
              )}
              {product.availableModels && (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#008FA8]/30 bg-[#008FA8]/10 px-3 py-1.5 text-xs font-semibold text-[#008FA8]">
                  <Layers className="h-3.5 w-3.5" />
                  Capacity: {product.availableModels}
                </div>
              )}
            </div>
          </div>

          {/* Datasheet Details */}
          <div className="md:col-span-7 space-y-5">
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#176343]">
                Product Overview
              </h4>
              <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#202C29]/90">
                {product.shortDescription}
              </p>
            </div>

            {product.features?.length > 0 && (
              <div>
                <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#176343]">
                  Key Features
                </h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {product.features.map((feature, index) => (
                    <li
                      key={`${feature}-${index}`}
                      className="flex items-start gap-2 rounded-lg bg-[#F7F9F8] px-3 py-2 text-sm text-[#202C29]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#176343]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.specifications?.length > 0 && (
              <div>
                <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#176343]">
                  Technical Specifications
                </h4>
                <div className="mt-2 overflow-hidden rounded-xl border border-[#D4A84B]/35">
                  <table className="w-full text-left text-sm">
                    <tbody className="divide-y divide-[#D4A84B]/20">
                      {product.specifications.map((spec, index) => (
                        <tr
                          key={`${spec.key}-${index}`}
                          className={index % 2 === 0 ? 'bg-[#F7F9F8]' : 'bg-white'}
                        >
                          <th className="w-2/5 px-4 py-2.5 font-semibold text-[#123D2B]">
                            {spec.key}
                          </th>
                          <td className="px-4 py-2.5 text-[#202C29]">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {product.industriesUsedIn && (
              <div className="rounded-xl border border-[#008FA8]/25 bg-[#F7F9F8] p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008FA8]">
                  <Factory className="h-4 w-4" />
                  Industries Used In
                </div>
                <p className="mt-1 text-sm text-[#202C29]">
                  {product.industriesUsedIn}
                </p>
              </div>
            )}

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(product.productName)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#123D2B] to-[#176343] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:brightness-110 border border-[#D4A84B]/50"
              >
                <MessageCircle className="h-4 w-4 text-[#D4A84B]" />
                WhatsApp Enquiry
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-[#202C29] hover:bg-[#F7F9F8] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
