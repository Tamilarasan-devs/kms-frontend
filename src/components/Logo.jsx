import kmsLogo from '../assets/kms-logo.jpg';

export default function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`flex items-center justify-center overflow-hidden ${
          dark
            ? 'rounded-lg bg-white px-2.5 py-1.5 shadow-sm'
            : 'rounded-md bg-white'
        }`}
      >
        <img
          src={kmsLogo}
          alt="KMS Industries Logo"
          className="h-9 sm:h-11 w-auto object-contain"
        />
      </div>
      <div className="hidden sm:block leading-tight border-l border-[#D4A84B]/40 pl-3">
        <span
          className={`block text-[11px] font-bold tracking-wider uppercase ${
            dark ? 'text-[#D4A84B]' : 'text-[#008FA8]'
          }`}
        >
          Kovai Machine Stores
        </span>
        <span
          className={`block text-[10px] font-medium ${
            dark ? 'text-white/75' : 'text-[#202C29]/65'
          }`}
        >
          Coimbatore • Since 2016
        </span>
      </div>
    </div>
  );
}
