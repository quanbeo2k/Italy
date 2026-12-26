import { useState } from 'react';
import {
  Compass,
  Headphones,
  Home,
  Maximize2,
  Menu,
  Minimize2,
  Music,
  Search,
  VolumeX,
  X,
} from 'lucide-react';
import type { ChapterId } from '../types/italy';

interface NavLinkItem {
  id: ChapterId;
  label: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { id: 'map', label: 'Bản đồ' },
  { id: 'history', label: 'Lịch sử' },
  { id: 'culture', label: 'Văn hóa' },
  { id: 'cuisine', label: 'Ẩm thực' },
  { id: 'landmarks', label: 'Danh lam' },
  { id: 'supercars', label: 'Siêu xe' },
  { id: 'fashion', label: 'Thời trang' },
  { id: 'science', label: 'Khoa học' },
  { id: 'facts', label: 'Thú vị' },
  { id: 'gallery', label: 'Thư viện' },
  { id: 'quiz', label: 'Quiz' },
];

interface NavbarProps {
  activeSection: ChapterId;
  journeyProgress: number;
  isTourOpen: boolean;
  isFullscreen: boolean;
  isMusicPlaying?: boolean;
  onNavigate: (id: ChapterId) => void;
  onOpenSearch: () => void;
  onToggleTour: () => void;
  onToggleMusic?: () => void;
  onToggleFullscreen: () => void;
}

export function Navbar({
  activeSection,
  journeyProgress,
  isTourOpen,
  isFullscreen,
  isMusicPlaying = false,
  onNavigate,
  onOpenSearch,
  onToggleTour,
  onToggleMusic,
  onToggleFullscreen,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: ChapterId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur-md">
      {/* Italian Flag Hairline */}
      <div className="italy-tricolor-bar h-1 w-full" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand + Back to Home */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1 text-left transition-colors hover:bg-stone-200/60"
            title="Quay lại Trang chủ"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#008C45] text-white shadow-sm">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <span className="font-display block whitespace-nowrap text-base font-bold tracking-wide text-[#1A1A1A] sm:text-lg">
                CIAO ITALIA
              </span>
              <span className="hidden whitespace-nowrap text-[10px] font-medium tracking-widest text-stone-500 uppercase sm:block">
                Hành trình nước Ý
              </span>
            </div>
          </button>

          {activeSection !== 'home' && (
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="hidden cursor-pointer items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-[#C9A84C] hover:text-[#1A1A1A] lg:inline-flex"
            >
              <Home className="h-3.5 w-3.5" />
              Trang chủ
            </button>
          )}
        </div>

        {/* Desktop Chapter Links */}
        <nav
          aria-label="Điều hướng chuyên mục"
          className="hidden items-center gap-1 xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
                <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'location' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#1A1A1A] text-[#FAF8F5]'
                    : 'text-stone-700 hover:bg-stone-200/70 hover:text-[#1A1A1A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {onToggleMusic && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={isMusicPlaying}
              className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                isMusicPlaying
                  ? 'border-[#C9A84C] bg-[#FAF3E0] text-[#8F6D19]'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-[#C9A84C]'
              }`}
              title="Bật/Tắt nhạc nền cổ điển Ý (Vivaldi – Mùa Xuân)"
            >
              {isMusicPlaying ? (
                <Music className="h-3.5 w-3.5 text-[#008C45]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Nhạc Ý</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#C9A84C] hover:text-[#1A1A1A]"
            aria-label="Tìm kiếm nội dung"
            title="Tìm kiếm (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Tìm kiếm</span>
          </button>

          <button
            type="button"
            onClick={onToggleTour}
            className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              isTourOpen
                ? 'bg-[#C9A84C] text-[#1A1A1A] shadow-sm'
                : 'bg-[#008C45] text-white hover:bg-[#007439]'
            }`}
          >
            <Headphones className="h-3.5 w-3.5" />
            <span>Tour Guide</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="hidden cursor-pointer items-center justify-center rounded-xl border border-stone-300 bg-white p-1.5 text-stone-700 transition-colors hover:border-[#C9A84C] hover:text-[#1A1A1A] sm:flex"
            aria-label={
              isFullscreen ? 'Thoát toàn màn hình' : 'Chế độ toàn màn hình'
            }
            title={
              isFullscreen ? 'Thoát toàn màn hình' : 'Chế độ toàn màn hình'
            }
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex cursor-pointer items-center justify-center rounded-xl border border-stone-300 bg-white p-1.5 text-stone-700 xl:hidden"
            aria-label="Mở menu chuyên mục"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Journey Progress Bar */}
      <div className="relative h-1 w-full bg-stone-200/80" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#008C45] via-[#C9A84C] to-[#CD212A] transition-all duration-300"
          style={{ width: `${journeyProgress}%` }}
        />
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-[#FAF8F5] px-4 py-3 shadow-lg xl:hidden">
          <div className="mb-2 flex items-center justify-between text-xs text-stone-500">
            <span>Tiến trình khám phá: {journeyProgress}%</span>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="cursor-pointer font-medium text-stone-700 underline sm:hidden"
            >
              {isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`cursor-pointer rounded-lg px-2.5 py-2 text-xs font-semibold ${
                activeSection === 'home'
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-white text-stone-700'
              }`}
            >
              Trang chủ
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-2 text-xs font-semibold ${
                  activeSection === item.id
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white text-stone-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
