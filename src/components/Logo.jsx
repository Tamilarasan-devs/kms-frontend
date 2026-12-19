export default function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4A84B]/70 shadow-sm ${
          dark ? 'bg-[#176343]' : 'bg-[#123D2B]'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          className="h-6 w-6 text-[#D4A84B]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M18 4L20.8 7.5L25.2 6.8L26.2 11.1L30.4 12.6L29.3 16.9L32 20.5L28.8 23.6L29.2 28L24.8 28.8L22.5 32.5L18.2 30.8L14 32.5L11.7 28.8L7.3 28L7.7 23.6L4.5 20.5L7.2 16.9L6.1 12.6L10.3 11.1L11.3 6.8L15.7 7.5L18 4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18.5" r="5.5" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="18" cy="18.5" r="2" fill="#D4A84B" />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block font-heading text-base sm:text-lg font-bold tracking-wide ${
            dark ? 'text-white' : 'text-[#123D2B]'
          }`}
        >
          KMS INDUSTRIES
        </span>
        <span
          className={`block text-[10px] sm:text-[11px] font-medium tracking-wider uppercase ${
            dark ? 'text-[#D4A84B]' : 'text-[#008FA8]'
          }`}
        >
          Kovai Machine Stores
        </span>
      </div>
    </div>
  );
}
