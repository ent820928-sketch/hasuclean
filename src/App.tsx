import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import KeyFeatures from './components/KeyFeatures';
import ServicesSection from './components/ServicesSection';
import WhyUsSection from './components/WhyUsSection';
import EstimateSimulator from './components/EstimateSimulator';
import ProcessSection from './components/ProcessSection';
import AppointmentTracker from './components/AppointmentTracker';
import SuccessModal from './components/SuccessModal';
import Footer from './components/Footer';
import BubbleBackground from './components/BubbleBackground';
import { Appointment } from './types';

const STORAGE_KEY = 'hasuclean24_bookings_v2';

export default function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  
  // Custom Modal Overlay States
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState('');

  // Admin Mode States
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPasswordOpen, setAdminPasswordOpen] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleAdminClick = () => {
    if (isAdmin) {
      setIsAdmin(false);
      setModalTitle('로그아웃 완료 👋');
      setModalContent('<p class="font-bold text-slate-600 text-center py-2">관리자 모드가 안전하게 해제되었습니다.</p>');
      setModalOpen(true);
    } else {
      setAdminPasswordOpen(true);
    }
  };

  const handleUpdateStatus = (id: string, newStatus: Appointment['status']) => {
    const updated = appointments.map((app) => 
      app.id === id ? { ...app, status: newStatus } : app
    );
    saveAppointments(updated);
  };

  const handleUpdateMemo = (id: string, newMemo: string) => {
    const updated = appointments.map((app) => 
      app.id === id ? { ...app, memo: newMemo } : app
    );
    saveAppointments(updated);
  };

  // 1. Initial Load of appointments from client-side localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setAppointments(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load appointments from localStorage', e);
    }
  }, []);

  // 2. Persist appointments on change
  const saveAppointments = (updated: Appointment[]) => {
    setAppointments(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save appointments to localStorage', e);
    }
  };

  // Add Appointment
  const handleAddAppointment = (newApp: Appointment) => {
    const updated = [newApp, ...appointments];
    saveAppointments(updated);

    // Render beautiful confirmation details inside custom HTML modal
    const servicesText = newApp.services.map(s => `<span class="text-sky-500 font-extrabold">#${s}</span>`).join(' ');
    
    setModalTitle('방문 예약 접수 완료! 🎉');
    setModalContent(`
      <div>
        <p class="mb-3 font-semibold text-slate-700">작성하신 예약 정보가 하수클린24 관제실로 안전하게 전송되었습니다.</p>
        <div class="mt-2 text-xs text-slate-600 space-y-1.5 bg-sky-50/50 p-3 rounded-xl border border-sky-100">
          <p><span class="text-slate-400 font-medium">● 접수항목:</span> ${servicesText}</p>
          <p><span class="text-slate-400 font-medium">● 신청자:</span> <span class="text-slate-900 font-bold">${newApp.name} 고객님</span></p>
          <p><span class="text-slate-400 font-medium">● 거주지:</span> <span class="text-slate-900 font-bold">${newApp.location}</span></p>
          <p><span class="text-slate-400 font-medium">● 연락처:</span> <span class="text-slate-900 font-bold">${newApp.phone}</span></p>
          <p><span class="text-slate-400 font-medium">● 희망일:</span> <span class="text-amber-600 font-black">${newApp.preferredTime}</span></p>
        </div>
        <p class="mt-4 text-xs font-semibold text-sky-600">
          🚨 담당 권역 엔지니어가 접수정보를 검토하여 곧바로 방문 협의를 위해 상기 번호로 무상 전화를 드립니다! (출장비 0원)
        </p>
      </div>
    `);
    setModalOpen(true);

    // Scroll to tracker section smoothly so their booking is instantly visible!
    setTimeout(() => {
      const trackerEl = document.getElementById('tracker');
      if (trackerEl) {
        trackerEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  };

  // Remove Appointment
  const handleDeleteAppointment = (id: string) => {
    const confirmed = window.confirm('진짜로 무료 출동/교체 예약을 취소하시겠습니까?');
    if (confirmed) {
      const updated = appointments.filter((app) => app.id !== id);
      saveAppointments(updated);
      
      setModalTitle('취소 성공! 🌊');
      setModalContent('<p class="font-bold text-slate-600 text-center py-2">예약 정보가 안정적으로 안전하게 폐기 취소 처리되었습니다.</p>');
      setModalOpen(true);
    }
  };

  // Trigger when they click a card above
  const handleSelectServiceFromCard = (serviceName: string) => {
    setSelectedService(serviceName);
  };

  // Form scroll trigger from footer/hero elements
  const handleScrollToEstimateForm = () => {
    const el = document.getElementById('estimate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col font-jua select-none antialiased text-slate-800">
      
      {/* Absolute Dynamic Bubbles Layer in background */}
      <div className="relative w-full overflow-hidden">
        <BubbleBackground />
        
        {/* Navigation Header */}
        <Header isAdmin={isAdmin} onAdminClick={handleAdminClick} />

        {/* Hero Banner Section */}
        <Hero onEstimateClick={handleScrollToEstimateForm} />

        {/* Key trust components */}
        <KeyFeatures />
      </div>

      {/* 24h Heavy-duty Call Banner 1 */}
      <section className="bg-amber-400 py-6 sm:py-8 border-y-4 border-slate-900 text-slate-950 relative z-15">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 text-center md:text-left">
          <div className="shrink-0">
            <span className="bg-slate-950 text-amber-300 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
              🚨 24시 긴급 하수구 해결 출동센터
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-tight text-slate-950">
              하수구 막힘 · 변기 뜷음 · 고압세척 즉시 해결!
            </h3>
            <p className="text-xs sm:text-sm font-extrabold text-slate-800 mt-1 whitespace-nowrap">
              서울, 경기, 인천 전지역 베테랑 기사 상시 대기. 미해결 시 비용 0원!
            </p>
          </div>
          <a 
            href="tel:010-9540-9545"
            className="active-touch-scale bg-slate-950 hover:bg-slate-900 text-white rounded-3xl px-6 sm:px-8 py-3.5 sm:py-4 flex items-center justify-center gap-3 shadow-xl shrink-0"
          >
            <Phone className="w-6 h-6 text-amber-400 animate-bounce shrink-0" fill="currentColor" />
            <div className="text-left select-text">
              <span className="block text-[10px] text-amber-400 font-extrabold leading-none mb-0.5">상담전화 바로걸기</span>
              <span className="block font-mono text-xl sm:text-2xl font-black text-white tracking-wider leading-none">010-9540-9545</span>
            </div>
          </a>
        </div>
      </section>

      {/* Services Cards lists */}
      <ServicesSection onSelectService={handleSelectServiceFromCard} />

      {/* Endorsement and Pledges */}
      <WhyUsSection />

      {/* Interactive Booking simulator with cost calculations */}
      <EstimateSimulator 
        onAddAppointment={handleAddAppointment}
        selectedServiceFromAbove={selectedService}
        clearSelectedService={() => setSelectedService(null)}
      />

      {/* Operational flowchart timeline */}
      <ProcessSection />

      {/* 24h Heavy-duty Call Banner 2 */}
      <section className="bg-gradient-to-r from-sky-500 to-sky-600 py-6 sm:py-8 border-y-4 border-sky-400 text-white relative z-15">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 text-center md:text-left">
          <div className="shrink-0">
            <span className="bg-white text-sky-600 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
              📅 무비용 방문 견적안내
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-tight text-white whitespace-nowrap">
              부담 없이 무료로 방문 견적 받아보세요!
            </h3>
            <p className="text-xs sm:text-sm font-extrabold text-sky-100 mt-1 whitespace-nowrap">
              상담원과 통화 후 현장 주소만 알려주시면 가장 가까운 엔지니어가 번개처럼 달려갑니다.
            </p>
          </div>
          <a 
            href="tel:010-9540-9545"
            className="active-touch-scale bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-3xl px-6 sm:px-8 py-3.5 sm:py-4 flex items-center justify-center gap-3 shadow-xl shrink-0"
          >
            <Phone className="w-6 h-6 text-slate-950 animate-bounce shrink-0" fill="currentColor" />
            <div className="text-left select-text">
              <span className="block text-[10px] text-slate-800 font-extrabold leading-none mb-0.5">24시 예약센터</span>
              <span className="block font-mono text-xl sm:text-2xl font-black text-slate-950 tracking-wider leading-none">010-9540-9545</span>
            </div>
          </a>
        </div>
      </section>

      {/* Real-time browser status list */}
      <AppointmentTracker 
        appointments={appointments}
        onDelete={handleDeleteAppointment}
        onRefresh={() => {}}
        isAdmin={isAdmin}
        onUpdateStatus={handleUpdateStatus}
        onUpdateMemo={handleUpdateMemo}
      />

      {/* Brand footer and smart responsive quickbars */}
      <Footer onEstimateClick={handleScrollToEstimateForm} />

      {/* Dynamic Success alerts modal dialog */}
      <SuccessModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        content={modalContent}
      />

      {/* Admin Password Gate Modal */}
      {adminPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] border-8 border-rose-100 p-8 max-w-sm w-full text-center shadow-2xl relative">
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🗝️
            </div>
            
            <h4 className="text-xl font-black text-slate-800 mb-1">관제 시스템 로그인</h4>
            <p className="text-xs text-slate-400 font-bold mb-4">하수클린24 본사 전용 비밀번호 인증</p>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (adminPasswordInput === '1515') {
                setIsAdmin(true);
                setAdminPasswordOpen(false);
                setAdminPasswordInput('');
                setPasswordError('');
                
                setModalTitle('인증 완료! ⚙️');
                setModalContent('<p class="font-black text-slate-700 text-center py-2">하수클린24 실시간 관제 시스템에 관리자 권한으로 로그인되었습니다.</p>');
                setModalOpen(true);
              } else {
                setPasswordError('비밀번호가 올바르지 않습니다. 다시 입력해주세요.');
              }
            }}>
              <input
                type="password"
                placeholder="비밀번호 4자리"
                value={adminPasswordInput}
                onChange={(e) => {
                  setAdminPasswordInput(e.target.value);
                  setPasswordError('');
                }}
                className="w-full text-center bg-slate-50 border-4 border-slate-100 focus:border-rose-400 focus:bg-white outline-none rounded-xl px-4 py-3 font-bold mb-2 tracking-widest text-lg text-slate-800"
                autoFocus
              />
              
              {passwordError && (
                <p className="text-[11px] text-red-500 font-black mb-3">{passwordError}</p>
              )}

              <div className="flex gap-2 font-bold text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setAdminPasswordOpen(false);
                    setAdminPasswordInput('');
                    setPasswordError('');
                  }}
                  className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl font-extrabold text-xs cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-black text-xs shadow-md shadow-rose-200 cursor-pointer"
                >
                  권한 승인
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
