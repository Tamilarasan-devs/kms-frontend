import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function ProductCard({ product, onViewDetails }) {
  return (
    <article className="group flex items-center gap-3.5 sm:gap-4 rounded-2xl border border-[#103727]/10 bg-white p-3.5 sm:p-4 shadow-[0_4px_16px_rgba(16,55,39,0.05)] transition-all duration-200 hover:border-[#D4A84B]/70 hover:shadow-[0_10px_28px_rgba(16,55,39,0.10)]">
      {/* Left Square Thumbnail */}
      <div
        onClick={() => onViewDetails(product)}
        className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#F7F9F8] p-2 overflow-hidden"
      >
        <img
          src={product.image?.url}
          alt={product.productName}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Right Details */}
      <div className="min-w-0 flex-1">
        <h3
          onClick={() => onViewDetails(product)}
          className="cursor-pointer font-heading text-sm sm:text-base font-bold text-[#103727] truncate group-hover:text-[#176343]"
        >
          {product.productName}
        </h3>

        <p className="mt-0.5 text-xs text-[#202C29]/65 truncate">
          {product.modelNumber ? `${product.modelNumber} | ` : ''}
          {product.availableModels || product.category}
        </p>

        {product.features?.length > 0 && (
          <p className="mt-1 text-xs font-semibold text-[#D4A84B] truncate">
            {product.features[0]}
          </p>
        )}

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="rounded-full bg-[#103727] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#176343] cursor-pointer"
          >
            View Details
          </button>

          <a
            href={getWhatsAppUrl(product.productName)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[#103727]/20 bg-[#F7F9F8] px-3.5 py-1.5 text-xs font-semibold text-[#103727] transition-colors hover:border-[#D4A84B] hover:bg-white"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#176343]" />
            Enquiry
          </a>
        </div>
      </div>
    </article>
  );
}
