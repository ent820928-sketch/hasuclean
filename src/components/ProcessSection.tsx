import { Milestone } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      step: 1,
      title: "간편 접수 & 상담",
      desc: "전화(010-9540-9545) 또는 온라인 예약을 통해 24시간 언제든 편하게 접수하세요."
    },
    {
      step: 2,
      title: "신속한 무료 현장진단",
      desc: "서울·경기·인천 각 지역의 엔지니어가 신속히 출동하여 최신 내시경으로 문제를 정밀 분석합니다."
    },
    {
      step: 3,
      title: "대면 맞춤 견적 조율",
      desc: "작업 방식과 합리적인 비용을 상세히 설명 드리고, 고객님의 전폭적인 동의 후에 안심 시공을 개시합니다."
    },
    {
      step: 4,
      title: "완벽 해결 및 A/S",
      desc: "속 시원하게 통수 및 수전·변기 조립을 완료한 뒤, 결과물을 함께 꼼꼼하게 확인시켜 드립니다."
    }
  ];

  return (
    <section id="process" className="bg-sky-50 py-16 md:py-24 relative z-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sky-500 text-lg font-black tracking-widest block mb-2 font-mono">FLOW</span>
          <h3 className="text-3xl md:text-4xl font-black text-slate-800">
            전화 한 통이면 끝! 초간단 해결 과정
          </h3>
          <p className="text-slate-500 font-bold mt-2">
            쉽고 투명하고 빠르게 수도권 배관 걱정을 덜어드려요.
          </p>
          <div className="w-16 h-1.5 bg-amber-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item) => (
            <div 
              key={item.step} 
              className="bg-white border-4 border-sky-100 rounded-3xl p-6 relative transition-transform hover:scale-103 duration-300 shadow-md"
            >
              <div className="absolute -top-6 left-6 w-12 h-12 bg-amber-400 text-slate-950 font-black rounded-full flex items-center justify-center text-xl shadow-md border-4 border-white font-sans">
                {item.step}
              </div>
              <h4 className="text-xl font-black text-slate-800 mt-2 mb-2">
                {item.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
