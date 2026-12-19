import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function ProductCard({ product, onViewDetails }) {
  const topFeatures = (product.features || []).slice(0, 3);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#103727]/10 bg-white shadow-[0_4px_20px_rgba(16,55,39,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A84B]/70 hover:shadow-[0_18px_38px_rgba(16,55,39,0.12)]">
      {/* Clean Studio Image Frame */}
      <div
        onClick={() => onViewDetails(product)}
        className="relative flex h-56 sm:h-60 w-full cursor-pointer items-center justify-center bg-[#F7F9F8] p-6 overflow-hidden"
      >
        {product.modelNumber && (
          <span className="absolute top-3.5 left-3.5 z-10 rounded-md border border-[#103727]/10 bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase text-[#103727]/75">
            {product.modelNumber}
          </span>
        )}

        <img
          src={product.image?.url}
          alt={product.productName}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Editorial Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {product.availableModels && (
          <span className="text-xs font-semibold tracking-wider uppercase text-[#008FA8] truncate">
            {product.availableModels}
          </span>
        )}

        <h3
          onClick={() => onViewDetails(product)}
          className="mt-1.5 cursor-pointer font-heading text-lg sm:text-xl font-bold leading-snug text-[#103727] line-clamp-2 transition-colors group-hover:text-[#176343]"
        >
          {product.productName}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#202C29]/75 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Minimal Gold-Dot Features */}
        {topFeatures.length > 0 && (
          <ul className="mt-4 flex-1 space-y-2 border-t border-[#103727]/8 pt-3.5">
            {topFeatures.map((feat, idx) => (
              <li
                key={`${feat}-${idx}`}
                className="flex items-center gap-2 text-xs sm:text-sm text-[#202C29]/85"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A84B]" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Clean Action Row */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#103727]/15 bg-white px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#103727] transition-colors hover:border-[#103727] hover:bg-[#103727] hover:text-white cursor-pointer"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </button>

          <a
            href={getWhatsAppUrl(product.productName)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#103727] px-3 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#176343]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#D4A84B]" />
            Enquiry
          </a>
        </div>
      </div>
    </article>
  );
}
