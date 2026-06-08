import { Phone, FileText, Check } from 'lucide-react';

interface HeroProps {
  onEstimateClick: () => void;
}

export default function Hero({ onEstimateClick }: HeroProps) {
  return (
    <section 
      id="hero-app"
      className="relative bg-gradient-to-b from-sky-100 to-sky-50 py-12 lg:py-20 overflow-hidden z-10"
    >
      {/* Wave shape curve at the bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-16 bg-white" 
        style={{ borderRadius: '100% 100% 0 0 / 100% 100% 0 0' }}
      />
      
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Texts & Main Call to Action */}
        <div className="text-center lg:text-left">
          <span className="inline-block bg-sky-200 text-sky-800 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            ✨ 서울 · 경기 · 인천 전지역 24시간 언제나 출동 대기!
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 leading-tight mb-6">
            막힌 곳은 뚫고!<br />
            <span className="text-sky-500 relative inline-block">
              노후 수전은 싹!
              <span className="absolute bottom-1 left-0 w-full h-3 bg-amber-200 -z-10 rounded-full" />
            </span><br />
            기분 좋게 바꿔드립니다!
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-bold mb-8 leading-relaxed">
            변기막힘, 싱크대막힘, 노후 수전 교체부터 배관 고압세척까지!<br />
            과잉 청구 없이 <strong className="text-amber-500 font-extrabold">현장 맞춤 무료 견적</strong>으로 정직하게 해결합니다.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              id="hero-call-primary"
              href="tel:010-9540-9545" 
              className="active-touch-scale bg-sky-500 hover:bg-sky-600 text-white text-xl sm:text-2xl px-6 sm:px-8 py-4 rounded-3xl font-black shadow-[0_5px_0_#0284c7] hover:shadow-[0_4px_0_#0284c7] active:translate-y-1 active:shadow-none transition-all flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3"
            >
              <div className="flex items-center gap-2">
                <Phone className="h-6 w-6 animate-bounce text-amber-300" fill="currentColor" />
                <span>24시 긴급 전화:</span>
              </div>
              <span className="text-amber-300 font-mono text-2xl sm:text-3xl tracking-wider">010-9540-9545</span>
            </a>
            <button 
              id="hero-scroll-estimate"
              onClick={onEstimateClick}
              className="active-touch-scale bg-emerald-400 hover:bg-emerald-500 text-white text-lg sm:text-xl px-6 sm:px-8 py-4 rounded-3xl font-black shadow-[0_5px_0_#059669] hover:shadow-[0_4px_0_#059669] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3 cursor-pointer text-left"
            >
              <FileText className="h-6 w-6" />
              무료 방문견적 신청
            </button>
          </div>

          {/* Extra Info */}
          <div className="mt-6 flex flex-wrap gap-4 justify-center lg:justify-start text-xs text-slate-500 font-bold">
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> 미해결 시 0원 약속
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-emerald-500 stroke-[3]" /> 베테랑 배관 엔지니어
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-emerald-500 stroke-[3]" strokeWidth={3} /> 친절 서비스
            </span>
          </div>
        </div>

        {/* Floating plumber waterdrop mascot svg */}
        <div className="relative flex justify-center items-center">
          {/* Back glows and dashes */}
          <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-amber-200/50 rounded-full filter blur-xl animate-pulse" />
          <div className="absolute w-64 h-64 md:w-80 md:h-80 border-4 border-dashed border-sky-300 rounded-full animate-[spin_20s_linear_infinite] opacity-60" />
          
          {/* Main Character Graphic SVG */}
          <div className="relative animate-float z-10 w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
              {/* Blue soft droplet shape */}
              <path d="M100 20 C60 70 40 95 40 125 A60 60 0 0 0 160 125 C160 95 140 70 100 20 Z" fill="#38bdf8" />
              
              {/* Yellow contractor safety helmet */}
              <path d="M45 105 C45 70 155 70 155 105 Z" fill="#fbbf24" stroke="#d97706" stroke-width="4"/>
              <rect x="92" y="65" width="16" height="15" rx="3" fill="#fbbf24" stroke="#d97706" stroke-width="4" />
              {/* Helmet safety center beam lamp */}
              <circle cx="100" cy="73" r="4" fill="#fff" />
              
              {/* Friendly plumber eyes */}
              <circle cx="80" cy="125" r="7" fill="#1e293b"/>
              <circle cx="120" cy="125" r="7" fill="#1e293b"/>
              <circle cx="83" cy="122" r="2.5" fill="white"/>
              <circle cx="123" cy="122" r="2.5" fill="white"/>
              {/* Cheek powder blush */}
              <ellipse cx="70" cy="132" rx="6" ry="3" fill="#f43f5e" opacity="0.6"/>
              <ellipse cx="130" cy="132" rx="6" ry="3" fill="#f43f5e" opacity="0.6"/>
              {/* Mouth smile */}
              <path d="M 94 136 Q 100 144 106 136" stroke="#1e293b" stroke-width="4" fill="none" stroke-linecap="round"/>
              
              {/* Shiny stars */}
              <path d="M 30 50 L 33 58 L 41 61 L 33 64 L 30 72 L 27 64 L 19 61 L 27 58 Z" fill="#fbbf24" className="animate-bounce" style={{ animationDelay: '0.5s' }} />
              <path d="M 170 80 L 172 85 L 177 87 L 172 89 L 170 94 L 168 89 L 163 87 L 168 85 Z" fill="#fbbf24" className="animate-bounce" style={{ animationDelay: '1s' }} />

              {/* Plumber wrench gear */}
              <g transform="translate(130, 130) rotate(-15)">
                <rect x="0" y="5" width="35" height="12" rx="3" fill="#94a3b8" />
                <circle cx="35" cy="11" r="10" fill="#64748b" />
                <path d="M 33 11 L 43 11" stroke="#f1f5f9" stroke-width="4"/>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
