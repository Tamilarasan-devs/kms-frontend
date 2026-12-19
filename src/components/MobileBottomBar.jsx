import { useLocation, useNavigate } from 'react-router-dom';
import { Home, LayoutGrid, Headset } from 'lucide-react';

const tabs = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/catalogue', label: 'Catalogue', icon: LayoutGrid },
  { path: '/contact', label: 'Contact', icon: Headset },
];

export default function MobileBottomBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleTabClick = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed left-1/2 z-40 w-[90%] max-w-[380px] -translate-x-1/2 md:hidden"
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}
    >
      <div className="rounded-2xl border border-[#D6A545]/45 bg-[#103727] px-2 py-1.5 shadow-[0_10px_28px_rgba(13,51,37,0.4)]">
        <div className="grid grid-cols-3">
          {tabs.map(({ path, label, icon: Icon }) => {
            const isActive = pathname === path;
            return (
              <button
                key={path}
                type="button"
                onClick={() => handleTabClick(path)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 transition-colors duration-200 active:scale-[0.97] cursor-pointer ${
                  isActive ? 'bg-[#0D3325]' : 'hover:bg-[#0D3325]/50'
                }`}
              >
                <Icon
                  strokeWidth={isActive ? 2 : 1.65}
                  className={`h-[18px] w-[18px] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#D6A545]'
                      : 'text-[#F7F7F5]/65 group-hover:text-[#F7F7F5]'
                  }`}
                />
                <span
                  className={`text-[11px] leading-none tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'font-semibold text-[#D6A545]'
                      : 'font-medium text-[#F7F7F5]/65 group-hover:text-[#F7F7F5]'
                  }`}
                >
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-[2px] rounded-full bg-[#D6A545] transition-all duration-250 ease-out ${
                    isActive ? 'w-5 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
