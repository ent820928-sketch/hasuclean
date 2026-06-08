import React, { useState, useEffect } from 'react';
import { Calendar, User, Phone, MapPin, CheckSquare, Sparkles, Smile } from 'lucide-react';
import { Appointment } from '../types';

interface EstimateSimulatorProps {
  onAddAppointment: (appointment: Appointment) => void;
  selectedServiceFromAbove: string | null;
  clearSelectedService: () => void;
}

export default function EstimateSimulator({ 
  onAddAppointment, 
  selectedServiceFromAbove,
  clearSelectedService
}: EstimateSimulatorProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [preferredTime, setPreferredTime] = useState('최대한 빠르게 (긴급 출동)');

  // Autoselect hook
  useEffect(() => {
    if (selectedServiceFromAbove) {
      if (!selectedServices.includes(selectedServiceFromAbove)) {
        setSelectedServices((prev) => [...prev, selectedServiceFromAbove]);
      }
      // Scroll to estimate form nicely
      const formEl = document.getElementById('estimate');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
      clearSelectedService();
    }
  }, [selectedServiceFromAbove, selectedServices, clearSelectedService]);

  const serviceCatalog = [
    { name: '싱크대 막힘', emoji: '🍳', price: '합리적 가격', sub: '싱막 배관 석션' },
    { name: '변기 막힘', emoji: '🚽', price: '합리적 가격', sub: '변막 관통 정밀통수' },
    { name: '수전 교체', emoji: '💧', price: '맞춤 자재 견적', sub: '싱크대/세면대 수전류' },
    { name: '도기 교체', emoji: '🛁', price: '철거포함 가성비', sub: '변기/세면도기 안심교체' },
    { name: '하수구 배수막힘', emoji: '🕸', price: '정교한 점검', sub: '배수통 역류 세척' },
    { name: '고압 세척', emoji: '🌀', price: '초고압 근본세척', sub: '자주 막히는 메인배관 고압스케일링' },
    { name: '내시경 진단', emoji: '🎥', price: '촬영비 할인적용', sub: '배관 내부 실시간 동영상 확인' },
    { name: '기타 수리', emoji: '🛠', price: '현장 확인 후 안내', sub: '부속교체 및 배관 부위 수리' },
  ];

  const handleCheckboxToggle = (srvName: string) => {
    setSelectedServices((prev) => 
      prev.includes(srvName) 
        ? prev.filter((item) => item !== srvName) 
        : [...prev, srvName]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      alert('점검이나 시공이 필요한 고민 부위를 최소 한 개 이상 선택해 주세요! 💡');
      return;
    }

    const newAppointment: Appointment = {
      id: Math.random().toString(36).substring(2, 9),
      services: selectedServices,
      name,
      phone,
      location,
      preferredTime,
      createdAt: new Date().toLocaleString('ko-KR', {
        timeZone: 'Asia/Seoul',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'pending'
    };

    onAddAppointment(newAppointment);

    // Reset Form
    setSelectedServices([]);
    setName('');
    setPhone('');
    setLocation('');
    setPreferredTime('최대한 빠르게 (긴급 출동)');
  };

  // Fun helper dynamically representing cost
  const getSimulatedEstimate = () => {
    if (selectedServices.length === 0) return '0원 (선택 시 예상 범위 계산)';
    let baseMin = 50000;
    let baseMax = 100000;
    
    selectedServices.forEach(srv => {
      if (srv === '고압 세척') {
        baseMin += 200000;
        baseMax += 350000;
      } else if (srv === '도기 교체') {
        baseMin += 120000;
        baseMax += 180000;
      } else if (srv === '수전 교체') {
        baseMin += 60000;
        baseMax += 110000;
      } else {
        baseMin += 30000;
        baseMax += 50000;
      }
    });

    return `약 ${baseMin.toLocaleString()}원 ~ ${baseMax.toLocaleString()}원 상당 (현장진단 후 정확하게 제시)`;
  };

  return (
    <section id="estimate" className="bg-gradient-to-b from-sky-50 to-white py-16 md:py-24 relative z-10 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Full Decorated Container Card */}
        <div className="bg-white border-8 border-sky-100 rounded-[3rem] p-6 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Yellow Corner Ribbon */}
          <div className="absolute top-0 right-0 bg-amber-400 text-slate-900 font-extrabold px-6 md:px-8 py-2 rounded-bl-3xl text-sm md:text-base border-b border-l border-amber-500 shadow-sm">
            💸 방문진단비 0원!
          </div>

          {/* Heading */}
          <div className="text-center mb-10 mt-4 md:mt-0">
            <h3 className="text-2xl md:text-4xl font-black text-slate-800 mb-4 tracking-tight">
              뚝딱! <span className="text-sky-500 underline decoration-amber-300 decoration-wavy">1분 간편 방문견적</span> 예약
            </h3>
            <p className="text-sm md:text-base text-slate-500 font-bold">
              현재 서울 · 경기 · 인천에서 겪고 계신 배관 상태를 선택해 주세요!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* 1. Services selection cards */}
            <div>
              <label className="block text-lg md:text-xl font-black text-slate-800 mb-4 flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-sky-500" />
                1. 어떤 고민이 있으신가요? (중복 선택 가능!)
              </label>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {serviceCatalog.map((srv) => {
                  const isChecked = selectedServices.includes(srv.name);
                  return (
                    <button
                      type="button"
                      key={srv.name}
                      onClick={() => handleCheckboxToggle(srv.name)}
                      className={`active-touch-scale relative border-4 w-full rounded-2xl p-3 md:p-4 flex flex-col items-center justify-center cursor-pointer transition-all select-none group text-center focus:outline-none ${
                        isChecked 
                          ? 'border-sky-500 bg-sky-50/70 shadow-inner' 
                          : 'border-slate-100 bg-white hover:border-sky-200'
                      }`}
                    >
                      {/* Invisible checkbox input so standard HTML form behaviors feel correct */}
                      <input 
                        type="checkbox" 
                        checked={isChecked}
                        onChange={() => {}} // handled by parent button click
                        className="absolute top-3 right-3 w-4 h-4 accent-sky-500 pointer-events-none"
                      />
                      
                      <div className="text-3xl md:text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                        {srv.emoji}
                      </div>
                      
                      <span className="font-extrabold text-sm md:text-base text-slate-800 block">
                        {srv.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold mt-1 block">
                        {srv.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Live Estimate Pricing Widget */}
            {selectedServices.length > 0 && (
              <div className="bg-sky-50 border-2 border-sky-100 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h5 className="font-black text-sky-700 text-sm flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                    하수클린24 대략적인 예상 표준 단가
                  </h5>
                  <p className="text-xs text-slate-500 font-bold mt-0.5">
                    *상세 관경 및 기름 슬러지 잔존 상황 등 고객님의 오버차징 최소화를 위해 방문진단 후 최종 협의가 표준 원칙입니다.
                  </p>
                </div>
                <div className="text-right sm:text-right w-full sm:w-auto mt-2 sm:mt-0 font-black text-sky-600 text-sm bg-white border border-sky-100 px-3 py-1.5 rounded-xl">
                  {getSimulatedEstimate()}
                </div>
              </div>
            )}

            {/* 2 & 3. Customer Name & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-base md:text-lg font-black text-slate-800 mb-2 flex items-center gap-1.5">
                  <User className="w-4.5 h-4.5 text-slate-400" />
                  2. 고객님 성함
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 홍길동"
                  className="w-full bg-slate-50 border-4 border-slate-100 focus:border-sky-400 focus:bg-white outline-none rounded-2xl px-4 py-3 font-bold transition-all text-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-base md:text-lg font-black text-slate-800 mb-2 flex items-center gap-1.5">
                  <Phone className="w-4.5 h-4.5 text-slate-400" />
                  3. 연락처
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="예: 010-1234-5678"
                  className="w-full bg-slate-50 border-4 border-slate-100 focus:border-sky-400 focus:bg-white outline-none rounded-2xl px-4 py-3 font-bold transition-all text-slate-800 text-sm"
                />
              </div>
            </div>

            {/* 4 & 5. Location & Time Preference */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-base md:text-lg font-black text-slate-800 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4.5 h-4.5 text-slate-400" />
                  4. 서비스 제공 지역 (동 단위까지만)
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="예: 서울 마포구 망원동 / 경기 부천시 역곡동"
                  className="w-full bg-slate-50 border-4 border-slate-100 focus:border-sky-400 focus:bg-white outline-none rounded-2xl px-4 py-3 font-bold transition-all text-slate-800 text-sm"
                />
              </div>

              <div>
                <label className="block text-base md:text-lg font-black text-slate-800 mb-2 flex items-center gap-1.5">
                  <Calendar className="w-4.5 h-4.5 text-slate-400" />
                  5. 방문 희망 일시
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full bg-slate-50 border-4 border-slate-100 focus:border-sky-400 focus:bg-white outline-none rounded-2xl px-4 py-3 font-extrabold transition-all text-slate-800 text-xs sm:text-sm cursor-pointer"
                >
                  <option value="최대한 빠르게 (긴급 출동)">🚨 최대한 빠르게 (수도권 긴급 당일출동!)</option>
                  <option value="오늘 안으로 편한 시간대">오늘 안으로 편한 시간에 방문</option>
                  <option value="주말이나 공휴일 선호">주말 및 공휴일 희망</option>
                  <option value="기사님과 전화로 예약 시간 협의">기사님과 전화 통화로 시간 결정</option>
                </select>
              </div>
            </div>

            {/* Note alert */}
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 text-amber-900 text-xs sm:text-sm font-bold leading-relaxed">
              ⚠️ <strong>안내 드립니다:</strong> 하수구와 배관의 정확한 교체 및 뚫음 비용은 작업 환경과 관경, 깊이에 따라 현장 점검이 필수적입니다. 저희 하수클린24는 서울, 경기, 인천 지역 어디든 무료로 신속히 방문하여 현장을 상세히 점검 후 투명한 맞춤 견적을 제시해 드립니다!
            </div>

            {/* Submit Button */}
            <button
              id="submit-estimate-btn"
              type="submit"
              className="active-touch-scale w-full bg-sky-500 hover:bg-sky-600 text-white text-lg md:text-xl py-4 sm:py-5 rounded-2xl font-black shadow-[0_6px_0_#0284c7] hover:shadow-[0_4px_0_#0284c7] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
              ⚡ 수도권 1:1 무료 방문 현장진단·견적 신청하기
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
