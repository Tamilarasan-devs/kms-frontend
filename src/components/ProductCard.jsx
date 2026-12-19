import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function ProductCard({ product, onViewDetails }) {
  return (
    <article className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 rounded-2xl border border-[#103727]/12 bg-white p-4 sm:p-5 shadow-[0_6px_22px_rgba(16,55,39,0.06)] transition-all duration-200 hover:border-[#D4A84B] hover:shadow-[0_14px_32px_rgba(16,55,39,0.12)]">
      {/* Machine Image Stage */}
      <div
        onClick={() => onViewDetails(product)}
        className="flex h-48 sm:h-36 w-full sm:w-36 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#F7F9F8] p-3 overflow-hidden"
      >
        <img
          src={product.image?.url}
          alt={product.productName}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="min-w-0 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {product.modelNumber && (
              <span className="rounded-md bg-[#F7F9F8] border border-[#103727]/10 px-2 py-0.5 text-[#103727]/80">
                {product.modelNumber}
              </span>
            )}
            {product.availableModels && (
              <span className="text-[#008FA8] truncate">
                {product.availableModels}
              </span>
            )}
          </div>

          <h3
            onClick={() => onViewDetails(product)}
            className="mt-1.5 cursor-pointer font-heading text-lg sm:text-xl font-bold leading-snug text-[#103727] group-hover:text-[#176343]"
          >
            {product.productName}
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-[#202C29]/75 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#103727] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#176343] cursor-pointer"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 text-[#D4A84B]" />
          </button>

          <a
            href={getWhatsAppUrl(product.productName)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#103727]/20 bg-[#F7F9F8] px-4 py-2 text-xs sm:text-sm font-semibold text-[#103727] transition-colors hover:border-[#D4A84B] hover:bg-white"
          >
            <MessageCircle className="h-4 w-4 text-[#176343]" />
            Enquiry
          </a>
        </div>
      </div>
    </article>
  );
}
