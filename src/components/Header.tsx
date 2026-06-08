import { useState, useEffect } from 'react';
import { Phone, CheckCircle, Menu, X } from 'lucide-react';

interface HeaderProps {
  isAdmin: boolean;
  onAdminClick: () => void;
}

export default function Header({ isAdmin, onAdminClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header 
      id="header-app"
      className={`sticky top-0 z-40 bg-white/95 border-b-4 border-sky-100 shadow-sm transition-all duration-300 ${
        isScrolled ? 'py-2' : 'py-3'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        {/* Logo and Waterdrop Mascot Character */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1.5 sm:gap-2 group text-left focus:outline-none shrink-0"
          id="logo-button"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sky-400 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 shrink-0">
            <svg viewBox="0 0 100 100" className="w-8 h-8 sm:w-9 sm:h-9 fill-white animate-pulse-gentle">
              <path d="M50 15 C30 45 20 60 20 75 A30 30 0 0 0 80 75 C80 60 70 45 50 15 Z" />
              <circle cx="42" cy="65" r="4" fill="#1e293b"/>
              <circle cx="58" cy="65" r="4" fill="#1e293b"/>
              <circle cx="44" cy="63" r="1.5" fill="white"/>
              <circle cx="60" cy="63" r="1.5" fill="white"/>
              <path d="M 46 72 Q 50 76 54 72" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>
              <ellipse cx="36" cy="69" rx="3" ry="1.5" fill="#f43f5e" opacity="0.6"/>
              <ellipse cx="64" cy="69" rx="3" ry="1.5" fill="#f43f5e" opacity="0.6"/>
            </svg>
          </div>
          <div className="shrink-0">
            <h1 className="text-xl sm:text-2xl font-black text-sky-500 tracking-tight flex items-baseline gap-1 whitespace-nowrap">
              하수클린<span className="text-amber-500 text-2xl sm:text-3xl font-black">24</span>
            </h1>
            <p className="text-[9px] sm:text-[10px] text-sky-400 font-sans tracking-widest -mt-1 font-bold whitespace-nowrap">DRAIN CLEAN SERVICE</p>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-lg text-slate-600 font-bold items-center">
          <button 
            onClick={() => scrollToSection('services')}
            className="hover:text-sky-500 transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-sky-200 rounded px-1"
          >
            해결 서비스
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="hover:text-sky-500 transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-sky-200 rounded px-1"
          >
            왜 하수클린24일까?
          </button>
          <button 
            onClick={() => scrollToSection('estimate')}
            className="hover:text-sky-500 transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-sky-200 rounded px-1"
          >
            방문견적 신청
          </button>
          <button 
            onClick={() => scrollToSection('process')}
            className="hover:text-sky-500 transition-colors cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-sky-200 rounded px-1"
          >
            진행 과정
          </button>
          <button 
            onClick={() => scrollToSection('tracker')}
            className="hover:text-amber-500 text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-full border border-amber-200 transition-all cursor-pointer"
          >
            예약 조회 🔍
          </button>
          <button 
            onClick={onAdminClick}
            className={`text-xs px-2.5 py-1 rounded-full border transition-all cursor-pointer font-extrabold ${
              isAdmin 
                ? 'bg-rose-500 text-white border-rose-600 shadow-sm animate-pulse-gentle' 
                : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-250'
            }`}
          >
            {isAdmin ? '⚙️ 관리자 ON' : '⚙️ 관리자'}
          </button>
        </nav>

        {/* Contact Hotline Button */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a 
            id="header-call-btn"
            href="tel:010-9540-9545" 
            className="bg-amber-400 hover:bg-amber-500 text-slate-950 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-black text-sm sm:text-base md:text-lg lg:text-xl flex items-center gap-1 sm:gap-2 shadow-[0_4px_0_#d97706] active:translate-y-1 active:shadow-none transition-all duration-150 animate-pulse-gentle shrink-0"
          >
            <Phone className="h-4.5 w-4.5 sm:h-5 sm:w-5 animate-bounce text-slate-950 shrink-0" fill="currentColor" />
            <span className="hidden leading-none sm:inline text-slate-900 font-extrabold text-xs sm:text-sm mr-0.5">24시 상담받기:</span>
            <span className="font-extrabold text-slate-950 font-mono tracking-wider leading-none text-sm sm:text-base md:text-lg lg:text-xl">010-9540-9545</span>
          </a>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 focus:outline-none hover:text-sky-500"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-sky-100 py-3 px-4 shadow-inner flex flex-col gap-3 font-bold text-slate-700">
          <button 
            onClick={() => scrollToSection('services')}
            className="py-2 px-3 hover:bg-sky-50 rounded-xl text-left"
          >
            해결 서비스
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="py-2 px-3 hover:bg-sky-50 rounded-xl text-left"
          >
            왜 하수클린24일까?
          </button>
          <button 
            onClick={() => scrollToSection('estimate')}
            className="py-2 px-3 hover:bg-sky-50 rounded-xl text-left"
          >
            방문견적 신청
          </button>
          <button 
            onClick={() => scrollToSection('process')}
            className="py-2 px-3 hover:bg-sky-50 rounded-xl text-left"
          >
            진행 과정
          </button>
          <button 
            onClick={() => scrollToSection('tracker')}
            className="py-2 px-3 text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-xl text-left flex justify-between items-center"
          >
            <span>실시간 내 예약 조회</span>
            <span className="text-xs bg-amber-400 text-slate-900 px-2 py-0.5 rounded-full">조회</span>
          </button>
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              onAdminClick();
            }}
            className={`py-2 px-3 rounded-xl text-left flex justify-between items-center font-extrabold text-sm ${
              isAdmin 
                ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-250'
            }`}
          >
            <span>⚙️ {isAdmin ? '관리자 모드 활성화 중' : '관리자 로그인 (1515)'}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${isAdmin ? 'bg-rose-500 text-white' : 'bg-slate-300 text-slate-800'}`}>
              {isAdmin ? 'ON' : 'GO'}
            </span>
          </button>
        </div>
      )}
    </header>
  );
}
