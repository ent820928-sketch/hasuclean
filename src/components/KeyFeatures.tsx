export default function KeyFeatures() {
  return (
    <section className="bg-white py-10 relative z-20">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Quick Dispatch */}
        <div className="flex items-center gap-4 bg-sky-50 border-2 border-sky-100 p-5 rounded-3xl transition-transform hover:scale-102 duration-300">
          <div className="w-14 h-14 bg-sky-400 rounded-2xl flex items-center justify-center shrink-0 text-3xl shadow-sm text-white">
            ⚡
          </div>
          <div>
            <h4 className="font-black text-xl text-slate-800">수도권 전지역 긴급출동</h4>
            <p className="text-sm text-slate-500 font-bold">서울, 경기, 인천 가장 빠른 기사님 매칭</p>
          </div>
        </div>

        {/* Card 2: Free Inspection */}
        <div className="flex items-center gap-4 bg-emerald-50 border-2 border-emerald-100 p-5 rounded-3xl transition-transform hover:scale-102 duration-300">
          <div className="w-14 h-14 bg-emerald-400 rounded-2xl flex items-center justify-center shrink-0 text-3xl shadow-sm text-white">
            🔍
          </div>
          <div>
            <h4 className="font-black text-xl text-slate-800">무료 방문 정밀진단</h4>
            <p className="text-sm text-slate-500 font-bold">직접 눈으로 보는 맞춤 무료 견적 제시</p>
          </div>
        </div>

        {/* Card 3: 100% AS Guarantee */}
        <div className="flex items-center gap-4 bg-amber-50 border-2 border-amber-100 p-5 rounded-3xl transition-transform hover:scale-102 duration-300">
          <div className="w-14 h-14 bg-amber-400 rounded-2xl flex items-center justify-center shrink-0 text-3xl shadow-sm text-white">
            🏆
          </div>
          <div>
            <h4 className="font-black text-xl text-slate-800">100% 안심 A/S 보장</h4>
            <p className="text-sm text-slate-500 font-bold">확실한 해결과 꼼꼼한 사후 관리 약속</p>
          </div>
        </div>
      </div>
    </section>
  );
}
