import { Phone } from 'lucide-react';

interface FooterProps {
  onEstimateClick: () => void;
}

export default function Footer({ onEstimateClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t-8 border-sky-500 relative z-25">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Box */}
          <div className="lg:col-span-2">
            <button 
              onClick={scrollToTop}
              className="flex items-center gap-2 mb-4 focus:outline-none text-left cursor-pointer shrink-0"
            >
              <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-2xl shadow-md shrink-0">
                💧
              </div>
              <h4 className="text-white text-2xl font-black tracking-tight whitespace-nowrap">하수클린24</h4>
            </button>
            <p className="text-sm text-slate-400 leading-relaxed mb-4 max-w-sm font-semibold">
              하수클린24는 하수구 막힘, 고압 세척, 싱크대 수리 및 변기 교체 등 수많은 배관 난공사를 전문으로 하는 베테랑 배관 케어 연합팀입니다. 속 썩이던 막힘 고민을 투명하고 깔끔하게 날려 드릴 것을 약속합니다.
            </p>
            <div className="mt-4">
              <a 
                href="tel:010-9540-9545" 
                className="inline-block bg-sky-950/60 p-4 rounded-2xl border-2 border-sky-500/30 hover:border-sky-400 shadow-lg text-left"
              >
                <p className="text-xs text-sky-400 font-extrabold mb-1">🚨 24시 연중무휴 긴급 출동직통</p>
                <p className="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-wider flex items-center gap-2">
                  <Phone className="w-6 h-6 animate-pulse text-amber-400" fill="currentColor" />
                  010-9540-9545
                </p>
              </a>
            </div>
          </div>

          {/* Quick Menu */}
          <div>
            <h5 className="text-white font-black text-lg mb-4">퀵 가이드 링크</h5>
            <ul className="space-y-2.5 font-bold text-sm">
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
                >
                  하수구 · 변기 막힘 해결
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
                >
                  주방 · 욕실 수전교체
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
                >
                  변기 교체 및 부속수리
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
                >
                  배관 초고압 세척
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('estimate')}
                  className="hover:text-white transition-colors cursor-pointer text-left focus:outline-none text-amber-400"
                >
                  무료 출동방문 상담신청
                </button>
              </li>
            </ul>
          </div>

          {/* Operation Hours */}
          <div>
            <h5 className="text-white font-black text-lg mb-4">서비스 운영안내</h5>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                🕒 <strong className="text-slate-200">운영시간:</strong> 연중무휴 24시간 항시대기
              </li>
              <li>
                🚚 <strong className="text-slate-200">출동지역:</strong> 서울 · 경기 · 인천 전지역 연합팀 엔지니어 즉시 배차
              </li>
              <li>
                💸 <strong className="text-slate-200">견적비용:</strong> 100% 무료 현장방문 진단제 (미해결 시 0원 약속)
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Rights */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-bold">
          <div className="text-center md:text-left space-y-1">
            <p>© 하수클린24 All rights reserved.</p>
            <p>대표번호: 010-9540-9545 | 사업자 정보 및 주소는 현장 상담 시 안내 및 영수증 상세 표기됩니다.</p>
          </div>
          <div className="flex gap-4">
            <button className="hover:underline hover:text-slate-300">개인정보처리방침</button>
            <span className="text-slate-800">|</span>
            <button className="hover:underline hover:text-slate-300">이용약관</button>
          </div>
        </div>

      </div>

      {/* Floating Bottom Quick Action Tab (Mobile ONLY - persistent) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md p-3 border-t-4 border-amber-400 flex gap-2 shadow-[0_-5px_15px_rgba(0,0,0,0.1)]">
        <button 
          onClick={onEstimateClick}
          className="active-touch-scale w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs py-3.5 px-1 rounded-2xl flex items-center justify-center gap-1 transition-colors cursor-pointer"
        >
          📝 견적예약
        </button>
        <a 
          href="tel:010-9540-9545" 
          className="active-touch-scale w-2/3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-lg py-3.5 px-3 rounded-2xl flex items-center justify-center gap-1.5 shadow-[0_3px_0_#d97706] active:translate-y-1 active:shadow-none transition-all"
        >
          <Phone className="h-5 w-5 animate-bounce text-slate-950 shrink-0" fill="currentColor" />
          <span className="font-mono font-black tracking-wide">010-9540-9545</span>
        </a>
      </div>
    </footer>
  );
}
