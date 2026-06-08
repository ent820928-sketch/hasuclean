import { Check } from 'lucide-react';

export default function WhyUsSection() {
  return (
    <section id="about" className="bg-white py-16 md:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Developer Representative Oath Emblem Card */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-sky-200/40 rounded-[40px] rotate-3 -z-10" />
          <div className="bg-gradient-to-tr from-sky-400 to-emerald-400 p-8 rounded-[40px] text-white shadow-2xl relative overflow-hidden max-w-md">
            {/* Background blur cloud decoration */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full filter blur-lg" />
            
            <h5 className="text-3xl font-black mb-4">💡 바른 마음 배관 약속</h5>
            <p className="text-white/95 leading-relaxed text-lg mb-6 font-medium">
              &ldquo;하수구 일은 안 보인다고 대충대충 하면 반드시 금방 다시 막히게 됩니다. 
              저희 하수클린24는 배관 속 내시경으로 꼼꼼히 비추며, 
              고객님의 눈으로 완벽히 통수된 것을 확인시켜 드릴 때까지 철수하지 않습니다.&rdquo;
            </p>
            
            <div className="flex items-center gap-4 border-t-2 border-white/20 pt-6">
              <div className="w-12 h-12 bg-white rounded-full overflow-hidden flex items-center justify-center font-extrabold text-sky-500 text-2xl shadow-inner shrink-0">
                👍
              </div>
              <div>
                <p className="font-extrabold text-lg">하수클린24 대표 엔지니어</p>
                <p className="text-sm text-white/85 font-semibold">배관 마스터 기술진 전원 수도권 출동 준비 완료</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Resolution List & Explanation */}
        <div>
          <span className="text-amber-500 text-lg font-extrabold tracking-widest block mb-2 font-mono">OUR RESOLUTION</span>
          <h3 className="text-3xl md:text-4xl font-black text-slate-800 mb-6 leading-tight">
            바가지 요금 ZERO!<br />
            <span className="text-sky-500">눈으로 보는 안심 서비스</span>를 선물합니다.
          </h3>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 font-medium">
            전화만으로는 집집마다 다른 정확한 배관 구조나 이물질 상태를 전부 알기 어렵습니다. 
            하수클린24는 일단 출동하여 <strong className="text-sky-500 font-extrabold">배관 현장을 꼼꼼하게 점검한 후 정직한 맞춤 견적</strong>을 먼저 산출해 드려요. 
            고객님의 동의 하에 작업을 진행하므로 불필요한 바가지 요금이 단 1원도 발생하지 않습니다!
          </p>

          {/* Strength Grid Checklist */}
          <ul className="space-y-4 font-bold text-base md:text-lg text-slate-700">
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center text-sm text-slate-950 shrink-0 font-black mt-1">
                ✔
              </span>
              <div>
                <p className="text-slate-800 font-black">최첨단 배관 전문 초고화질 내시경 카메라 탑재</p>
                <p className="text-slate-500 text-sm font-semibold mt-0.5">배관 속 이물질 종류와 파손 여부를 직접 대형 모니터로 정밀 확인</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center text-sm text-slate-950 shrink-0 font-black mt-1">
                ✔
              </span>
              <div>
                <p className="text-slate-800 font-black">오물 넘침 및 위생 걱정 없는 철저한 청결/보양 보장</p>
                <p className="text-slate-500 text-sm font-semibold mt-0.5">바닥 패드 보양 처리 및 소독 세척으로 위생적이고 쾌적한 마무리</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center text-sm text-slate-950 shrink-0 font-black mt-1">
                ✔
              </span>
              <div>
                <p className="text-slate-800 font-black">기기 작업 불가 시 0원, 비용을 청구하지 않습니다!</p>
                <p className="text-slate-500 text-sm font-semibold mt-0.5">정직하게 결과물로만 승부하며 원인을 파악하지 못했거나 해결 안 될 경우 출장비 0원</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
