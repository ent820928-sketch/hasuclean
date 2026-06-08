import { useState } from 'react';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      name: "하수구 · 변기 막힘",
      tagKey: "싱크대 막힘", // maps to the simulator input checkbox value
      desc: "싱크대 막힘(싱막), 변기 막힘(변막) 등 배관 내 이물질을 최첨단 석션기와 관통기로 확실하게 시원하게 뚫어냅니다!",
      tags: ["#싱막", "#변막", "#즉시해결"],
      color: "border-sky-100 bg-sky-100 text-sky-600 hoverColor:bg-sky-500",
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 fill-sky-500">
          <path d="M30 65 L30 55 C30 40 45 35 50 35 C55 35 70 40 70 55 L70 65" stroke="#38bdf8" strokeWidth="4" fill="none"/>
          <path d="M25 65 H75 V75 Q75 85 65 85 H35 Q25 85 25 75 Z" />
          <rect x="42" y="15" width="16" height="30" rx="3" fill="#f59e0b"/>
          <path d="M32 45 H68 V52 H32 Z" fill="#ef4444" />
        </svg>
      )
    },
    {
      id: 2,
      name: "싱크대 · 욕실 수전",
      tagKey: "수전 교체",
      desc: "낡고 녹슬어 물이 뚝뚝 떨어지는 주방 싱크대 수전, 세면대 수전, 샤워기 수전을 물샘 없이 아주 깔끔하게 새 제품으로 교체해 드려요.",
      tags: ["#물샘방지", "#수전교체"],
      color: "border-amber-100 bg-amber-100 text-amber-600 hoverColor:bg-amber-500",
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 fill-amber-500">
          <path d="M30 50 H65 C75 50 75 30 65 30 H60 V25 Q60 20 55 20 Q50 20 50 25 V30 H30 Z" />
          <circle cx="40" cy="50" r="8" />
          <path d="M40 65 C35 75 30 80 30 85 A10 10 0 0 0 50 85 C50 80 45 75 40 65 Z" fill="#38bdf8"/>
        </svg>
      )
    },
    {
      id: 3,
      name: "변기 교체 · 부속 수리",
      tagKey: "도기 교체",
      desc: "금이 간 위험한 변기 교체 시공부터 끊임없이 소리 나는 물탱크 필밸브, 플러시 밸브 등 고장 난 내부 소모품 부속품 교체 수리까지 완벽히 해결!",
      tags: ["#변기교체", "#부속수리"],
      color: "border-emerald-100 bg-emerald-100 text-emerald-600 hoverColor:bg-emerald-500",
      icon: (
        <svg viewBox="0 0 100 100" className="w-15 h-15 fill-emerald-500">
          <rect x="25" y="15" width="25" height="40" rx="4" />
          <path d="M45 55 Q45 75 55 75 H75 Q85 75 85 55 Z" />
          <ellipse cx="65" cy="52" rx="20" ry="6" fill="#10b981"/>
          <rect x="30" y="25" width="6" height="12" rx="1" fill="#fff" />
        </svg>
      )
    },
    {
      id: 4,
      name: "배관 고압세척",
      tagKey: "고압 세척",
      desc: "자주 막히는 고질적인 기름때 배관은 특수 초고압 세척기로 배관 속 유지를 모두 부수고 스케일링하여 아예 새 배관처럼 깨끗하게 청소해 드립니다.",
      tags: ["#고압세척", "#근본적해결"],
      color: "border-rose-100 bg-rose-100 text-rose-600 hoverColor:bg-rose-500",
      icon: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 fill-rose-500">
          <rect x="20" y="40" width="40" height="15" rx="3" />
          <rect x="30" y="52" width="12" height="25" rx="2" transform="rotate(15 30 52)" />
          <path d="M33 75 Q45 90 60 85" stroke="#f43f5e" strokeWidth="6" fill="none" strokeLinecap="round"/>
          <path d="M63 47 L85 35 M63 47 L90 47 M63 47 L85 60" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="bg-sky-50/50 py-16 md:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sky-500 text-lg font-black tracking-widest block mb-2">SERVICES</span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 leading-tight">
            배관에 관한 모든 고민,<br />
            <span className="text-sky-500">하수클린24</span>가 신속히 해결해요!
          </h3>
          <div className="w-24 h-2 bg-amber-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const isHovered = hoveredCard === index;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => onSelectService(service.tagKey)}
                className="bg-white border-4 border-slate-100 hover:border-sky-200 rounded-3xl p-6 shadow-xl hover:-translate-y-3 cursor-pointer transition-all duration-300 flex flex-col items-center text-center group"
              >
                {/* SVG Icon Area */}
                <div className="w-24 h-24 bg-sky-50/80 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 animate-wiggle-hover">
                  {service.icon}
                </div>

                <h4 className="text-2xl font-black text-slate-800 mb-2">{service.name}</h4>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                  {service.desc}
                </p>

                {/* Tags */}
                <div className="mt-auto flex flex-wrap justify-center gap-1.5 pt-3">
                  {service.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="bg-sky-50 text-sky-600 font-extrabold px-3 py-1 rounded-full text-xs group-hover:bg-sky-500 group-hover:text-white transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <p className="text-sm font-bold text-slate-500">
            💡 위 서비스 아이콘을 클릭하시면 아래 예약폼에서 자동으로 점검 항목에 체크됩니다!
          </p>
        </div>
      </div>
    </section>
  );
}
