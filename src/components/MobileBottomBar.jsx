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
      className="fixed left-1/2 z-40 w-[92%] max-w-[390px] -translate-x-1/2 md:hidden"
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}
    >
      <div className="rounded-full border border-[#D4A84B]/35 bg-[#103727] p-1.5 shadow-[0_12px_30px_rgba(16,55,39,0.35)]">
        <div className="flex items-center justify-between gap-1">
          {tabs.map(({ path, label, icon: Icon }) => {
            const isActive = pathname === path;
            return (
              <button
                key={path}
                type="button"
                onClick={() => handleTabClick(path)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-center gap-2 rounded-full py-2.5 transition-all duration-200 active:scale-95 cursor-pointer ${
                  isActive
                    ? 'flex-[1.4] bg-white px-4 text-[#103727] font-semibold shadow-xs'
                    : 'flex-1 px-3 text-white/75 hover:text-white'
                }`}
              >
                <Icon
                  strokeWidth={isActive ? 2 : 1.75}
                  className="h-[18px] w-[18px] shrink-0"
                />
                {isActive && (
                  <span className="text-xs font-bold tracking-wide">
                    {label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
